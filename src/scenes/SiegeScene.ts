import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { store } from '../core/state';
import { sfx } from '../core/audio';
import { registerGameTextures } from '../game/textures';
import { LandscapeHUD } from '../ui/hud';

/**
 * Chapter 3 (Ep 18–21): Betrayal at Yan Fortress — Siege Escape!
 * Shatter 3 Array Pillars to drop the ambush barrier, then Chạy Bo through the exit gate.
 * Clearing this ascends the player to Foundation Realm (Trúc Cơ)!
 */
export class SiegeScene extends Phaser.Scene {
  private hud!: LandscapeHUD;
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private bolts!: Phaser.Physics.Arcade.Group;
  private pillars!: Phaser.Physics.Arcade.Group;
  private enemyOrbs!: Phaser.Physics.Arcade.Group;
  private escapeGate!: Phaser.GameObjects.Rectangle;

  private pillarsLeft = 3;
  private attackCd = 0;
  private dashCd = 0;
  private fireTimer = 1.1;
  private done = false;

  constructor() {
    super('SiegeScene');
  }

  create(): void {
    registerGameTextures(this);
    store.state.stage = 'siege';
    store.state.hp = store.state.maxHp;
    store.save();

    const g = this.add.graphics();
    g.fillGradientStyle(0x2a1414, 0x1e1318, 0x451b1b, 0x120a0d, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    g.lineStyle(4, PALETTE.crimsonBright, 0.55);
    g.strokeRoundedRect(64, 134, GAME_WIDTH - 128, GAME_HEIGHT - 228, 20);

    this.escapeGate = this.add.rectangle(GAME_WIDTH - 86, GAME_HEIGHT / 2 + 12, 36, 150, PALETTE.crimsonBright, 0.3);
    this.escapeGate.setStrokeStyle(2.5, PALETTE.crimsonBright, 0.8);

    this.physics.world.setBounds(70, 140, GAME_WIDTH - 140, GAME_HEIGHT - 240);
    this.bolts = this.physics.add.group();
    this.pillars = this.physics.add.group();
    this.enemyOrbs = this.physics.add.group();

    this.player = this.physics.add.sprite(170, GAME_HEIGHT / 2 + 12, 'player').setScale(1.1);
    this.player.setCollideWorldBounds(true);

    [[470, 250], [670, 490], [870, 270]].forEach(([x, y]) => {
      const p = this.pillars.create(x, y, 'pillar') as Phaser.Physics.Arcade.Sprite;
      p.setImmovable(true).setData('hp', 55);
    });

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,J,K,L,SPACE,ONE') as Record<string, Phaser.Input.Keyboard.Key>;

    this.hud = new LandscapeHUD(this, 'siegeBadge', {
      onAttack: () => this.fire('basic'),
      onSkill: () => this.fire('skill'),
      onTalisman: () => this.fire('tali'),
      onDash: () => this.dash(),
      onPill: () => this.usePill(),
      onToggleLang: () => this.hud.setObjective(t('siegeObj', store.state.lang)),
    });
    this.hud.setObjective(t('siegeObj', store.state.lang));

    this.physics.add.overlap(this.bolts, this.pillars, (bolt, pillar) => {
      const b = bolt as Phaser.Physics.Arcade.Image;
      const p = pillar as Phaser.Physics.Arcade.Sprite;
      const dmg = (b.getData('dmg') as number) || 18;
      b.destroy();
      const hp = ((p.getData('hp') as number) || 40) - dmg;
      p.setData('hp', hp);
      sfx.hit();
      p.setTint(0xffc999);
      this.time.delayedCall(75, () => p.active && p.clearTint());
      if (hp <= 0) {
        p.destroy();
        sfx.shieldBreak();
        this.pillarsLeft--;
        if (this.pillarsLeft <= 0) {
          this.escapeGate.setFillStyle(PALETTE.jadeGlow, 0.55);
          this.escapeGate.setStrokeStyle(3, PALETTE.jadeGlow, 1);
          this.hud.showToast(
            store.state.lang === 'vi'
              ? 'Đại trận đã phá! Chạy Bo ngay qua cổng phải!'
              : 'Array shattered! Sprint through the right gate!',
            3.2,
          );
        }
      }
    });

    this.physics.add.overlap(this.player, this.enemyOrbs, (_p, orb) => {
      orb.destroy();
      sfx.hurt();
      store.state.hp = Math.max(10, store.state.hp - 12);
      this.cameras.main.shake(100, 0.007);
      this.hud.refresh();
    });
  }

  private fire(kind: 'basic' | 'skill' | 'tali'): void {
    if (this.done || this.attackCd > 0) return;
    if (kind === 'tali' && store.state.talismans > 0) {
      store.state.talismans--;
      sfx.talisman();
    } else if (kind === 'skill' && store.state.qi >= 18) {
      store.state.qi -= 18;
      sfx.skill();
    } else {
      sfx.slash();
    }
    this.attackCd = 0.24;
    const target = this.pillars.getFirstAlive() as Phaser.Physics.Arcade.Sprite | null;
    const ang = target ? Phaser.Math.Angle.Between(this.player.x, this.player.y, target.x, target.y) : 0;
    const bolt = this.bolts.create(this.player.x, this.player.y, kind === 'tali' ? 'bolt_tali' : 'bolt_jade') as Phaser.Physics.Arcade.Image;
    bolt.setRotation(ang).setData('dmg', kind === 'tali' ? 40 : kind === 'skill' ? 24 : 18 + store.state.atkBonus);
    this.physics.velocityFromRotation(ang, 560, bolt.body!.velocity);
    this.time.delayedCall(1500, () => bolt.active && bolt.destroy());
    this.hud.refresh();
  }

  private dash(): void {
    if (this.dashCd > 0) return;
    this.dashCd = 0.55;
    sfx.dash();
    store.state.dashCount++;
    const dir = new Phaser.Math.Vector2(this.player.body!.velocity.x, this.player.body!.velocity.y);
    if (dir.lengthSq() < 8) dir.set(1, 0);
    dir.normalize();
    this.tweens.add({
      targets: this.player,
      x: Phaser.Math.Clamp(this.player.x + dir.x * 175, 80, GAME_WIDTH - 80),
      y: Phaser.Math.Clamp(this.player.y + dir.y * 140, 150, GAME_HEIGHT - 120),
      duration: 135,
    });
  }

  private usePill(): void {
    if (store.state.pills <= 0) return;
    store.state.pills--;
    store.state.hp = Math.min(store.state.maxHp, store.state.hp + 55);
    sfx.alchemy();
    this.hud.refresh();
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    store.state.elapsedSeconds += dt;
    store.state.qi = Math.min(store.state.maxQi, store.state.qi + dt * 12);
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.dashCd = Math.max(0, this.dashCd - dt);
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
    this.player.setVelocity(v.x * 300, v.y * 260);
    if (vx < -0.1) this.player.setFlipX(true);
    if (vx > 0.1) this.player.setFlipX(false);

    if (Phaser.Input.Keyboard.JustDown(this.keys.J)) this.fire('basic');
    if (Phaser.Input.Keyboard.JustDown(this.keys.K)) this.fire('skill');
    if (Phaser.Input.Keyboard.JustDown(this.keys.L)) this.fire('tali');
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.dash();
    if (Phaser.Input.Keyboard.JustDown(this.keys.ONE)) this.usePill();

    // Active pillars fire ambush volleys
    this.fireTimer -= dt;
    if (this.fireTimer <= 0) {
      this.fireTimer = 1.6;
      this.pillars.children.iterate((obj) => {
        const p = obj as Phaser.Physics.Arcade.Sprite;
        if (!p.active) return true;
        const a = Phaser.Math.Angle.Between(p.x, p.y, this.player.x, this.player.y);
        const orb = this.enemyOrbs.create(p.x, p.y, 'bolt_poison') as Phaser.Physics.Arcade.Image;
        orb.setTint(0xef5a4d);
        this.physics.velocityFromRotation(a, 240, orb.body!.velocity);
        this.time.delayedCall(2600, () => orb.active && orb.destroy());
        return true;
      });
    }

    if (
      this.pillarsLeft <= 0 &&
      Phaser.Math.Distance.Between(this.player.x, this.player.y, this.escapeGate.x, this.escapeGate.y) < 76
    ) {
      this.done = true;
      store.ascendToTier('foundation');
      store.state.artifacts.shieldCharm = true;
      store.unlockChapter(4);
      store.state.stage = 'ch3_war';
      store.save();
      sfx.victory();
      this.scene.start('ChapterScene', { stage: 'ch3_war' });
    }
  }
}
