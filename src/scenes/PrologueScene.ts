import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { store } from '../core/state';
import { sfx } from '../core/audio';
import { LandscapeHUD } from '../ui/hud';

/**
 * Ep 1 Cold Open / Flash-Forward:
 * 200 years later in the Shattered Star Sea — player briefly wields Core-stage bolts
 * against the Abyssal Sea-Beast, then flashes back to the humble Valley origin.
 */
export class PrologueScene extends Phaser.Scene {
  private hud!: LandscapeHUD;
  private player!: Phaser.Physics.Arcade.Sprite;
  private boss!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private bolts!: Phaser.Physics.Arcade.Group;
  private enemyOrbs!: Phaser.Physics.Arcade.Group;

  private bossHp = 100;
  private bossMaxHp = 100;
  private elapsed = 0;
  private attackCd = 0;
  private dashCd = 0;
  private bossAttackCd = 1.4;
  private finishing = false;

  constructor() {
    super('PrologueScene');
  }

  create(): void {
    // Deep ocean arena
    const g = this.add.graphics();
    g.fillGradientStyle(0x0b1f29, 0x0b1f29, 0x15414f, 0x0f2d36, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Shimmering sea rings
    for (let i = 0; i < 6; i++) {
      g.lineStyle(2, 0x3b8ea5, 0.14);
      g.strokeEllipse(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20, 260 + i * 160, 120 + i * 74);
    }

    this.physics.world.setBounds(60, 120, GAME_WIDTH - 120, GAME_HEIGHT - 220);
    this.bolts = this.physics.add.group();
    this.enemyOrbs = this.physics.add.group();

    this.player = this.physics.add.sprite(300, GAME_HEIGHT / 2 + 20, 'player').setScale(1.25);
    this.player.setCollideWorldBounds(true);
    this.player.setTint(0xcfffe8); // radiant Core aura

    this.boss = this.physics.add.sprite(GAME_WIDTH - 320, GAME_HEIGHT / 2 + 10, 'boss_seabeast').setScale(1.65);
    this.boss.setCollideWorldBounds(true);
    this.tweens.add({ targets: this.boss, y: this.boss.y - 14, duration: 1500, yoyo: true, repeat: -1 });

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,J,K,L,SPACE') as Record<string, Phaser.Input.Keyboard.Key>;

    this.hud = new LandscapeHUD(this, 'prologueBadge', {
      onAttack: () => this.fireBolt(false),
      onSkill: () => this.fireBolt(true),
      onTalisman: () => this.fireBolt(true),
      onDash: () => this.dash(),
      onToggleLang: () => this.hud.setObjective(t('prologueObj', store.state.lang)),
    });
    this.hud.setObjective(t('prologueObj', store.state.lang));
    this.hud.refresh(t('realmCore', store.state.lang));
    this.hud.setBoss(t('prologueBoss', store.state.lang), 1);

    // Skip button
    const skip = this.add.text(GAME_WIDTH - 110, 118, t('btnSkip', store.state.lang), {
      fontSize: '14px',
      color: HEX.goldBright,
      backgroundColor: '#0a1211bb',
      padding: { x: 10, y: 5 },
    }).setDepth(600).setInteractive({ useHandCursor: true });
    skip.on('pointerdown', () => this.finishPrologue());

    // Collisions
    this.physics.add.overlap(this.bolts, this.boss, (_boss, bolt) => {
      const b = bolt as Phaser.Physics.Arcade.Image;
      const dmg = (b.getData('dmg') as number) || 12;
      b.destroy();
      this.damageBoss(dmg);
    });
    this.physics.add.overlap(this.player, this.enemyOrbs, (_p, orb) => {
      orb.destroy();
      sfx.hurt();
      this.cameras.main.shake(120, 0.008);
    });

    sfx.bossRoar();
  }

  private fireBolt(heavy: boolean): void {
    if (this.finishing || this.attackCd > 0) return;
    this.attackCd = heavy ? 0.36 : 0.19;
    const tex = heavy ? 'bolt_tali' : 'bolt_jade';
    const count = heavy ? 3 : 1;
    const baseAngle = Phaser.Math.Angle.Between(this.player.x, this.player.y, this.boss.x, this.boss.y);
    if (heavy) sfx.skill();
    else sfx.slash();

    for (let i = 0; i < count; i++) {
      const spread = (i - (count - 1) / 2) * 0.22;
      const ang = baseAngle + spread;
      const bolt = this.bolts.create(this.player.x, this.player.y, tex) as Phaser.Physics.Arcade.Image;
      bolt.setRotation(ang);
      bolt.setData('dmg', heavy ? 14 : 9);
      this.physics.velocityFromRotation(ang, 620, bolt.body!.velocity);
      this.time.delayedCall(1600, () => bolt.active && bolt.destroy());
    }
  }

  private dash(): void {
    if (this.finishing || this.dashCd > 0) return;
    this.dashCd = 0.7;
    sfx.dash();
    store.state.dashCount++;
    const dir = new Phaser.Math.Vector2(this.player.body!.velocity.x, this.player.body!.velocity.y);
    if (dir.lengthSq() < 10) dir.set(1, 0);
    dir.normalize();
    this.tweens.add({
      targets: this.player,
      x: Phaser.Math.Clamp(this.player.x + dir.x * 165, 80, GAME_WIDTH - 80),
      y: Phaser.Math.Clamp(this.player.y + dir.y * 135, 140, GAME_HEIGHT - 120),
      duration: 150,
    });
  }

  private damageBoss(dmg: number): void {
    if (this.finishing) return;
    sfx.hit();
    this.bossHp = Math.max(0, this.bossHp - dmg);
    this.boss.setTint(0xffb5a7);
    this.time.delayedCall(80, () => this.boss.active && this.boss.clearTint());
    this.hud.setBoss(t('prologueBoss', store.state.lang), this.bossHp / this.bossMaxHp);
    if (this.bossHp <= 0) this.finishPrologue();
  }

  private finishPrologue(): void {
    if (this.finishing) return;
    this.finishing = true;
    sfx.dew();
    const overlay = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, PALETTE.inkDeep, 0).setDepth(900);
    const caption = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2, t('prologueFlash', store.state.lang), {
      fontSize: '26px',
      color: HEX.paperWarm,
      fontStyle: 'italic',
      align: 'center',
      wordWrap: { width: 820 },
    }).setOrigin(0.5).setDepth(901).setAlpha(0);

    this.tweens.add({ targets: overlay, alpha: 1, duration: 700 });
    this.tweens.add({
      targets: caption,
      alpha: 1,
      duration: 700,
      delay: 300,
      onComplete: () => {
        this.time.delayedCall(1500, () => {
          store.state.stage = 'valley';
          store.save();
          this.scene.start('ValleyScene');
        });
      },
    });
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    this.elapsed += dt;
    store.state.elapsedSeconds += dt;
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.dashCd = Math.max(0, this.dashCd - dt);
    this.hud.update(dt);

    if (this.finishing) return;

    // Auto-transition after 22s so the cold open always stays brisk
    if (this.elapsed > 22) {
      this.finishPrologue();
      return;
    }

    let vx = this.hud.joyVector.x;
    let vy = this.hud.joyVector.y;
    if (this.cursors.left.isDown || this.keys.A.isDown) vx -= 1;
    if (this.cursors.right.isDown || this.keys.D.isDown) vx += 1;
    if (this.cursors.up.isDown || this.keys.W.isDown) vy -= 1;
    if (this.cursors.down.isDown || this.keys.S.isDown) vy += 1;
    const v = new Phaser.Math.Vector2(vx, vy);
    if (v.length() > 1) v.normalize();
    this.player.setVelocity(v.x * 320, v.y * 280);
    if (vx < -0.1) this.player.setFlipX(true);
    if (vx > 0.1) this.player.setFlipX(false);

    if (Phaser.Input.Keyboard.JustDown(this.keys.J)) this.fireBolt(false);
    if (Phaser.Input.Keyboard.JustDown(this.keys.K) || Phaser.Input.Keyboard.JustDown(this.keys.L)) this.fireBolt(true);
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.dash();

    // Sea-Beast wave orbs
    this.bossAttackCd -= dt;
    if (this.bossAttackCd <= 0) {
      this.bossAttackCd = 1.65;
      const base = Phaser.Math.Angle.Between(this.boss.x, this.boss.y, this.player.x, this.player.y);
      for (let i = -2; i <= 2; i++) {
        const orb = this.enemyOrbs.create(this.boss.x - 40, this.boss.y, 'bolt_poison') as Phaser.Physics.Arcade.Image;
        orb.setTint(0x69e2f5);
        this.physics.velocityFromRotation(base + i * 0.24, 240, orb.body!.velocity);
        this.time.delayedCall(2800, () => orb.active && orb.destroy());
      }
    }
  }
}
