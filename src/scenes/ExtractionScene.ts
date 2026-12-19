import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { store } from '../core/state';
import { sfx } from '../core/audio';
import { registerGameTextures } from '../game/textures';
import { LandscapeHUD } from '../ui/hud';

/**
 * Chapter 2b (Ep 12–17): Crimson-Wood Extraction Dungeon.
 * Gather 3 Foundation Cores & herbs while evading/fighting rival AI cultivators
 * (aggro scales with Exposure!) then extract via the Jade Exit Gate.
 */
export class ExtractionScene extends Phaser.Scene {
  private hud!: LandscapeHUD;
  private player!: Phaser.Physics.Arcade.Sprite;
  private companion!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private bolts!: Phaser.Physics.Arcade.Group;
  private enemies!: Phaser.Physics.Arcade.Group;
  private cores: Phaser.GameObjects.Image[] = [];
  private exitGate!: Phaser.GameObjects.Rectangle;

  private collected = 0;
  private attackCd = 0;
  private dashCd = 0;
  private enemyShotCd = 1.4;
  private done = false;

  constructor() {
    super('ExtractionScene');
  }

  create(): void {
    registerGameTextures(this);
    store.state.stage = 'extraction';
    store.state.hp = store.state.maxHp;
    store.save();

    const g = this.add.graphics();
    g.fillGradientStyle(0x281518, 0x1e1316, 0x3b1f1e, 0x170e10, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Ancient crimson mist trees
    [[180, 210], [420, 520], [740, 220], [920, 510], [1080, 240]].forEach(([x, y]) => {
      this.add.image(x, y, 'bamboo').setTint(0xc76969).setScale(1.25).setDepth(y * 0.1);
    });

    // Exit Gate on the right
    this.exitGate = this.add.rectangle(GAME_WIDTH - 92, GAME_HEIGHT / 2 + 10, 42, 160, PALETTE.jadeGlow, 0.35);
    this.exitGate.setStrokeStyle(2.5, PALETTE.jadeGlow, 0.9);
    this.add.text(GAME_WIDTH - 126, GAME_HEIGHT / 2 + 10, store.state.lang === 'vi' ? 'CỔNG RÚT' : 'EXTRACT', {
      fontSize: '12px',
      color: HEX.jade,
      backgroundColor: '#0a1211cc',
      padding: { x: 6, y: 3 },
    }).setOrigin(1, 0.5);

    this.physics.world.setBounds(60, 130, GAME_WIDTH - 120, GAME_HEIGHT - 220);
    this.bolts = this.physics.add.group();
    this.enemies = this.physics.add.group();

    this.player = this.physics.add.sprite(150, GAME_HEIGHT / 2 + 10, 'player').setScale(1.08);
    this.player.setCollideWorldBounds(true);

    this.companion = this.physics.add.sprite(150, GAME_HEIGHT / 2 - 60, 'companion').setScale(1.02);
    this.companion.setCollideWorldBounds(true);

    // 3 Foundation Core objectives
    const spots = [[420, 240], [670, 510], [920, 310]];
    this.cores = spots.map(([x, y]) => {
      const c = this.add.image(x, y, 'core_item').setScale(1.15);
      this.tweens.add({ targets: c, scale: 1.32, duration: 900, yoyo: true, repeat: -1 });
      return c;
    });

    // Rival cultivators
    [[540, 300], [820, 440], [1000, 260]].forEach(([x, y]) => {
      const e = this.enemies.create(x, y, 'enemy_cult') as Phaser.Physics.Arcade.Sprite;
      e.setScale(1.15).setCollideWorldBounds(true);
      e.setData('hp', 55);
    });

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,J,K,L,SPACE,E,ONE') as Record<string, Phaser.Input.Keyboard.Key>;

    this.hud = new LandscapeHUD(this, 'extractionBadge', {
      onAttack: () => this.fire('basic'),
      onSkill: () => this.fire('skill'),
      onTalisman: () => this.fire('tali'),
      onDash: () => this.dash(),
      onPill: () => this.usePill(),
      onInteract: () => this.collectNearby(),
      onToggleLang: () => this.hud.setObjective(t('extractionObj', store.state.lang)),
    });
    this.hud.setObjective(t('extractionObj', store.state.lang));

    this.physics.add.overlap(this.bolts, this.enemies, (bolt, enemy) => {
      const b = bolt as Phaser.Physics.Arcade.Image;
      const e = enemy as Phaser.Physics.Arcade.Sprite;
      const dmg = (b.getData('dmg') as number) || 14;
      b.destroy();
      const hp = ((e.getData('hp') as number) || 40) - dmg;
      e.setData('hp', hp);
      sfx.hit();
      e.setTint(0xffa4a4);
      this.time.delayedCall(75, () => e.active && e.clearTint());
      if (hp <= 0) {
        e.destroy();
        store.state.spiritStones += 15;
        store.state.herbs += 1;
        this.hud.refresh();
      }
    });

    this.physics.add.overlap(this.player, this.enemies, () => {
      if (this.enemyShotCd <= 0) {
        this.enemyShotCd = 0.85;
        this.damagePlayer(12);
      }
    });
  }

  private fire(kind: 'basic' | 'skill' | 'tali'): void {
    if (this.done || this.attackCd > 0) return;
    if (kind === 'tali' && store.state.talismans > 0) {
      store.state.talismans--;
      store.addExposure(6);
      sfx.talisman();
    } else if (kind === 'skill' && store.state.qi >= 20) {
      store.state.qi -= 20;
      store.addExposure(4);
      sfx.skill();
    } else {
      sfx.slash();
    }
    this.attackCd = 0.25;
    let target = this.enemies.getFirstAlive() as Phaser.Physics.Arcade.Sprite | null;
    const ang = target
      ? Phaser.Math.Angle.Between(this.player.x, this.player.y, target.x, target.y)
      : this.player.flipX ? Math.PI : 0;
    const bolt = this.bolts.create(this.player.x, this.player.y, kind === 'tali' ? 'bolt_tali' : 'bolt_jade') as Phaser.Physics.Arcade.Image;
    bolt.setRotation(ang).setData('dmg', kind === 'tali' ? 38 : kind === 'skill' ? 22 : 16 + store.state.atkBonus);
    this.physics.velocityFromRotation(ang, 540, bolt.body!.velocity);
    this.time.delayedCall(1500, () => bolt.active && bolt.destroy());
    this.hud.refresh();
  }

  private dash(): void {
    if (this.dashCd > 0) return;
    this.dashCd = 0.6;
    sfx.dash();
    store.state.dashCount++;
    const dir = new Phaser.Math.Vector2(this.player.body!.velocity.x, this.player.body!.velocity.y);
    if (dir.lengthSq() < 8) dir.set(1, 0);
    dir.normalize();
    this.tweens.add({
      targets: this.player,
      x: Phaser.Math.Clamp(this.player.x + dir.x * 165, 80, GAME_WIDTH - 80),
      y: Phaser.Math.Clamp(this.player.y + dir.y * 135, 140, GAME_HEIGHT - 120),
      duration: 145,
    });
  }

  private usePill(): void {
    if (store.state.pills <= 0) return;
    store.state.pills--;
    store.state.hp = Math.min(store.state.maxHp, store.state.hp + 55);
    sfx.alchemy();
    this.hud.refresh();
  }

  private collectNearby(): void {
    for (const c of this.cores) {
      if (c.active && Phaser.Math.Distance.Between(this.player.x, this.player.y, c.x, c.y) < 76) {
        c.destroy();
        this.collected++;
        store.state.foundationCores++;
        store.state.herbs += 1;
        store.addExposure(12);
        sfx.dew();
        this.hud.showToast(
          store.state.lang === 'vi'
            ? `Thu được Chủ Dược Trúc Cơ (${this.collected}/3)!`
            : `Foundation Core secured (${this.collected}/3)!`,
          1.8,
        );
        this.hud.refresh();
      }
    }
  }

  private damagePlayer(dmg: number): void {
    sfx.hurt();
    store.state.hp = Math.max(0, store.state.hp - dmg);
    this.cameras.main.shake(100, 0.007);
    this.hud.refresh();
    if (store.state.hp <= 0) {
      store.state.retreatCount++;
      store.addExposure(-20);
      store.state.hp = Math.round(store.state.maxHp * 0.85);
      store.save();
      this.scene.start('MarketScene');
    }
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    store.state.elapsedSeconds += dt;
    store.state.qi = Math.min(store.state.maxQi, store.state.qi + dt * 10);
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.dashCd = Math.max(0, this.dashCd - dt);
    this.enemyShotCd = Math.max(0, this.enemyShotCd - dt);
    this.hud.update(dt);

    if (this.done) return;

    let vx = this.hud.joyVector.x;
    let vy = this.hud.joyVector.y;
    if (this.cursors.left.isDown || this.keys.A.isDown) vx -= 1;
    if (this.cursors.right.isDown || this.keys.D.isDown) vx += 1;
    if (this.cursors.up.isDown || this.keys.W.isDown) vy -= 1;
    if (this.cursors.down.isDown || this.keys.S.isDown) vy += 1;
    const v = new Phaser.Math.Vector2(vx, vy);
    if (v.length() > 1) v.normalize();
    this.player.setVelocity(v.x * 290, v.y * 255);
    if (vx < -0.1) this.player.setFlipX(true);
    if (vx > 0.1) this.player.setFlipX(false);

    // Auto-collect cores on touch too for snappy mobile feel
    this.collectNearby();

    if (Phaser.Input.Keyboard.JustDown(this.keys.J)) this.fire('basic');
    if (Phaser.Input.Keyboard.JustDown(this.keys.K)) this.fire('skill');
    if (Phaser.Input.Keyboard.JustDown(this.keys.L)) this.fire('tali');
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.dash();
    if (Phaser.Input.Keyboard.JustDown(this.keys.ONE)) this.usePill();

    // Iron Echo follows player
    const cAng = Phaser.Math.Angle.Between(this.companion.x, this.companion.y, this.player.x - 50, this.player.y - 40);
    if (Phaser.Math.Distance.Between(this.companion.x, this.companion.y, this.player.x - 50, this.player.y - 40) > 20) {
      this.physics.velocityFromRotation(cAng, 220, this.companion.body!.velocity);
    } else {
      this.companion.setVelocity(0, 0);
    }

    // Rival cultivators chase speed scales with Exposure!
    const chaseSpeed = 105 + store.state.exposure * 0.9;
    this.enemies.children.iterate((obj) => {
      const e = obj as Phaser.Physics.Arcade.Sprite;
      if (!e.active) return true;
      const a = Phaser.Math.Angle.Between(e.x, e.y, this.player.x, this.player.y);
      this.physics.velocityFromRotation(a, chaseSpeed, e.body!.velocity);
      return true;
    });

    // Extract at right gate!
    if (Phaser.Math.Distance.Between(this.player.x, this.player.y, this.exitGate.x, this.exitGate.y) < 76) {
      if (this.collected >= 3) {
        this.done = true;
        store.state.spiritStones += 40;
        store.unlockChapter(3);
        store.state.stage = 'siege';
        store.save();
        sfx.victory();
        this.scene.start('SiegeScene');
      } else {
        this.hud.showToast(
          store.state.lang === 'vi'
            ? `Cần đủ 3 Chủ Dược Trúc Cơ (${this.collected}/3) hoặc nhấn [MAP] để rút sớm!`
            : `Gather all 3 Foundation Cores (${this.collected}/3) before extracting!`,
          1.4,
        );
      }
    }
  }
}
