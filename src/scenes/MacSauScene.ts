import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { store } from '../core/state';
import { sfx } from '../core/audio';
import { LandscapeHUD } from '../ui/hud';

/**
 * Ep 4 Boss Fight: Physician Mac Sau in the Eastern Pavilion.
 * Features telegraphed poison rings, tactical dash, and a Possession QTE at 45% HP.
 */
export class MacSauScene extends Phaser.Scene {
  private hud!: LandscapeHUD;
  private player!: Phaser.Physics.Arcade.Sprite;
  private boss!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private bolts!: Phaser.Physics.Arcade.Group;
  private enemyOrbs!: Phaser.Physics.Arcade.Group;

  private bossHp = 220;
  private bossMaxHp = 220;
  private attackCd = 0;
  private dashCd = 0;
  private bossCd = 1.2;
  private qteTriggered = false;
  private qteActive = false;
  private qteProgress = 0;
  private qteText?: Phaser.GameObjects.Text;
  private qteBarBg?: Phaser.GameObjects.Rectangle;
  private qteBarFill?: Phaser.GameObjects.Rectangle;
  private won = false;

  constructor() {
    super('MacSauScene');
  }

  create(): void {
    store.state.stage = 'boss_macsau';
    store.state.hp = store.state.maxHp;
    store.state.qi = store.state.maxQi;
    store.save();

    // Moody Eastern Pavilion interior
    const g = this.add.graphics();
    g.fillGradientStyle(0x1b1224, 0x1b1224, 0x2d1b36, 0x130d19, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    g.lineStyle(3, PALETTE.goldAntique, 0.35);
    g.strokeRoundedRect(90, 130, GAME_WIDTH - 180, GAME_HEIGHT - 230, 18);
    // Floor seal circle
    g.lineStyle(2, PALETTE.poisonGlow, 0.25);
    g.strokeCircle(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 12, 165);

    this.physics.world.setBounds(96, 136, GAME_WIDTH - 192, GAME_HEIGHT - 242);
    this.bolts = this.physics.add.group();
    this.enemyOrbs = this.physics.add.group();

    this.player = this.physics.add.sprite(280, GAME_HEIGHT / 2 + 10, 'player').setScale(1.12);
    this.player.setCollideWorldBounds(true);

    this.boss = this.physics.add.sprite(GAME_WIDTH - 320, GAME_HEIGHT / 2 + 10, 'boss_macsau').setScale(1.3);
    this.boss.setCollideWorldBounds(true);

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,J,K,L,SPACE,ONE') as Record<string, Phaser.Input.Keyboard.Key>;

    this.hud = new LandscapeHUD(this, 'boss1Badge', {
      onAttack: () => this.attackAction(),
      onSkill: () => this.fireBolt('skill'),
      onTalisman: () => this.fireBolt('tali'),
      onDash: () => this.dash(),
      onPill: () => this.usePill(),
      onToggleLang: () => this.hud.setObjective(t('boss1Obj', store.state.lang)),
    });
    this.hud.setObjective(t('boss1Obj', store.state.lang));
    this.hud.setBoss(t('boss1Name', store.state.lang), 1);

    this.physics.add.overlap(this.bolts, this.boss, (_b, bolt) => {
      const b = bolt as Phaser.Physics.Arcade.Image;
      const dmg = (b.getData('dmg') as number) || 14;
      b.destroy();
      this.damageBoss(dmg);
    });
    this.physics.add.overlap(this.player, this.enemyOrbs, (_p, orb) => {
      orb.destroy();
      this.damagePlayer(14);
    });

    sfx.bossRoar();
  }

  private attackAction(): void {
    if (this.qteActive) {
      this.advanceQte();
      return;
    }
    this.fireBolt('basic');
  }

  private fireBolt(kind: 'basic' | 'skill' | 'tali'): void {
    if (this.won || this.qteActive || this.attackCd > 0) return;
    if (kind === 'tali') {
      if (store.state.talismans <= 0) return;
      store.state.talismans--;
      store.addExposure(6);
      sfx.talisman();
    } else if (kind === 'skill') {
      if (store.state.qi < 22) return;
      store.state.qi -= 22;
      store.addExposure(4);
      sfx.skill();
    } else {
      sfx.slash();
    }

    this.attackCd = kind === 'basic' ? 0.24 : 0.42;
    const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, this.boss.x, this.boss.y);
    const tex = kind === 'tali' ? 'bolt_tali' : 'bolt_jade';
    const dmg = kind === 'tali' ? 32 : kind === 'skill' ? 22 : 12;
    const bolt = this.bolts.create(this.player.x, this.player.y, tex) as Phaser.Physics.Arcade.Image;
    bolt.setRotation(ang);
    bolt.setData('dmg', dmg);
    this.physics.velocityFromRotation(ang, kind === 'tali' ? 560 : 500, bolt.body!.velocity);
    this.time.delayedCall(1800, () => bolt.active && bolt.destroy());
    this.hud.refresh();
  }

  private dash(): void {
    if (this.won) return;
    if (this.qteActive) {
      this.advanceQte();
      return;
    }
    if (this.dashCd > 0) return;
    this.dashCd = 0.65;
    sfx.dash();
    store.state.dashCount++;
    const dir = new Phaser.Math.Vector2(this.player.body!.velocity.x, this.player.body!.velocity.y);
    if (dir.lengthSq() < 8) dir.set(this.player.flipX ? -1 : 1, 0);
    dir.normalize();
    this.tweens.add({
      targets: this.player,
      x: Phaser.Math.Clamp(this.player.x + dir.x * 165, 110, GAME_WIDTH - 110),
      y: Phaser.Math.Clamp(this.player.y + dir.y * 135, 150, GAME_HEIGHT - 120),
      duration: 145,
    });
  }

  private usePill(): void {
    if (store.state.pills <= 0) return;
    store.state.pills--;
    store.state.hp = Math.min(store.state.maxHp, store.state.hp + 55);
    store.state.qi = store.state.maxQi;
    sfx.alchemy();
    this.hud.refresh();
  }

  private startQte(): void {
    this.qteTriggered = true;
    this.qteActive = true;
    this.qteProgress = 18;
    sfx.bossRoar();
    this.boss.setTint(PALETTE.poisonGlow);
    this.qteText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 48, t('boss1QtePrompt', store.state.lang), {
      fontSize: '22px',
      color: HEX.poison,
      backgroundColor: '#0a1211ee',
      padding: { x: 16, y: 8 },
      fontStyle: 'bold',
    }).setOrigin(0.5).setDepth(700);
    this.qteBarBg = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 8, 360, 20, 0x1b0f26, 0.95).setDepth(700);
    this.qteBarFill = this.add.rectangle(GAME_WIDTH / 2 - 180, GAME_HEIGHT / 2 + 8, 60, 16, PALETTE.jadeGlow, 1)
      .setOrigin(0, 0.5)
      .setDepth(701);
  }

  private advanceQte(): void {
    this.qteProgress += 15;
    sfx.hit();
    this.cameras.main.shake(60, 0.004);
    if (this.qteProgress >= 100) {
      this.qteActive = false;
      this.qteText?.destroy();
      this.qteBarBg?.destroy();
      this.qteBarFill?.destroy();
      this.boss.clearTint();
      sfx.shieldBreak();
      this.damageBoss(35);
    }
  }

  private damageBoss(dmg: number): void {
    if (this.won) return;
    sfx.hit();
    this.bossHp = Math.max(0, this.bossHp - dmg);
    this.boss.setTint(0xff9aa2);
    this.time.delayedCall(75, () => this.boss.active && !this.qteActive && this.boss.clearTint());
    this.hud.setBoss(t('boss1Name', store.state.lang), this.bossHp / this.bossMaxHp);

    if (!this.qteTriggered && this.bossHp > 0 && this.bossHp <= this.bossMaxHp * 0.45) {
      this.startQte();
    }

    if (this.bossHp <= 0) {
      this.won = true;
      store.state.poisonActive = false;
      store.state.companionUnlocked = true;
      store.state.artifacts.ironEcho = true;
      store.state.bossesDefeated++;
      store.state.spiritStones += 30;
      store.state.talismans += 3;
      store.state.pills += 1;
      store.state.stage = 'peak_kimquang';
      store.save();
      sfx.victory();
      this.hud.showToast(t('boss1Won', store.state.lang), 3.4);
      this.time.delayedCall(2600, () => this.scene.start('PeakScene'));
    }
  }

  private damagePlayer(dmg: number): void {
    if (this.won) return;
    sfx.hurt();
    store.state.hp = Math.max(0, store.state.hp - dmg);
    this.cameras.main.shake(120, 0.008);
    this.hud.refresh();
    if (store.state.hp <= 0) {
      store.state.hp = Math.round(store.state.maxHp * 0.8);
      store.state.retreatCount++;
      store.addExposure(-20);
      store.save();
      this.scene.start('ValleyScene');
    }
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    store.state.elapsedSeconds += dt;
    store.state.qi = Math.min(store.state.maxQi, store.state.qi + dt * 11);
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.dashCd = Math.max(0, this.dashCd - dt);
    this.hud.update(dt);
    this.hud.refresh();

    if (this.won) return;

    if (this.qteActive) {
      this.qteProgress = Math.max(0, this.qteProgress - dt * 18);
      if (this.qteBarFill) this.qteBarFill.width = 360 * (this.qteProgress / 100);
      if (Phaser.Input.Keyboard.JustDown(this.keys.J) || Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) {
        this.advanceQte();
      }
      if (this.qteProgress <= 0) {
        this.damagePlayer(22);
        this.qteProgress = 25;
      }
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
    this.player.setVelocity(v.x * 290, v.y * 255);
    if (vx < -0.1) this.player.setFlipX(true);
    if (vx > 0.1) this.player.setFlipX(false);

    if (Phaser.Input.Keyboard.JustDown(this.keys.J)) this.attackAction();
    if (Phaser.Input.Keyboard.JustDown(this.keys.K)) this.fireBolt('skill');
    if (Phaser.Input.Keyboard.JustDown(this.keys.L)) this.fireBolt('tali');
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.dash();
    if (Phaser.Input.Keyboard.JustDown(this.keys.ONE)) this.usePill();

    // Boss subtle chase & poison orb patterns
    const bAng = Phaser.Math.Angle.Between(this.boss.x, this.boss.y, this.player.x, this.player.y);
    const dist = Phaser.Math.Distance.Between(this.boss.x, this.boss.y, this.player.x, this.player.y);
    if (dist > 260) {
      this.physics.velocityFromRotation(bAng, 95, this.boss.body!.velocity);
    } else {
      this.boss.setVelocity(0, 0);
    }

    this.bossCd -= dt;
    if (this.bossCd <= 0) {
      this.bossCd = 1.9;
      for (let i = -1; i <= 1; i++) {
        const orb = this.enemyOrbs.create(this.boss.x, this.boss.y, 'bolt_poison') as Phaser.Physics.Arcade.Image;
        this.physics.velocityFromRotation(bAng + i * 0.34, 240, orb.body!.velocity);
        this.time.delayedCall(2800, () => orb.active && orb.destroy());
      }
      // Telegraphed poison ground ring under player
      const rx = this.player.x;
      const ry = this.player.y;
      const ring = this.add.circle(rx, ry, 58, PALETTE.poison, 0.22);
      ring.setStrokeStyle(2, PALETTE.poisonGlow, 0.85);
      this.time.delayedCall(820, () => {
        if (!this.won && Phaser.Math.Distance.Between(this.player.x, this.player.y, rx, ry) < 58) {
          this.damagePlayer(18);
        }
        ring.destroy();
      });
    }
  }
}
