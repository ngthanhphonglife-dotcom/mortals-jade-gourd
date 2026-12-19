import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { store } from '../core/state';
import { sfx } from '../core/audio';
import { LandscapeHUD } from '../ui/hud';

/**
 * Ep 5–6 Climax: Sunset Peak vs Golden-Bell Envoy.
 * Features Iron Echo puppet companion AI, Golden Shield (cracked by Talismans),
 * and a live Tactical Retreat Gate ("Chạy Bo") on the left edge!
 */
export class PeakScene extends Phaser.Scene {
  private hud!: LandscapeHUD;
  private player!: Phaser.Physics.Arcade.Sprite;
  private companion!: Phaser.Physics.Arcade.Sprite;
  private boss!: Phaser.Physics.Arcade.Sprite;
  private bossShieldRing!: Phaser.GameObjects.Arc;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private bolts!: Phaser.Physics.Arcade.Group;
  private enemyOrbs!: Phaser.Physics.Arcade.Group;
  private retreatGate!: Phaser.GameObjects.Rectangle;

  private bossHp = 260;
  private bossMaxHp = 260;
  private shieldHp = 80;
  private shieldMaxHp = 80;
  private attackCd = 0;
  private dashCd = 0;
  private bossCd = 1.4;
  private compCd = 1.0;
  private won = false;

  constructor() {
    super('PeakScene');
  }

  create(): void {
    store.state.stage = 'peak_kimquang';
    store.state.hp = store.state.maxHp;
    store.state.qi = store.state.maxQi;
    store.state.talismans = Math.max(store.state.talismans, 4);
    store.save();

    // Warm sunset cliff panorama
    const g = this.add.graphics();
    g.fillGradientStyle(0x4b241c, 0x2f1d28, 0xc76d35, 0x1e1918, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    // Low setting sun
    g.fillStyle(0xffd27a, 0.28);
    g.fillCircle(GAME_WIDTH / 2, 175, 128);
    g.fillStyle(0xffb55a, 0.9);
    g.fillCircle(GAME_WIDTH / 2, 175, 62);
    // Stone cliff plateau
    g.fillStyle(0x2e2923, 0.95);
    g.fillRoundedRect(70, 180, GAME_WIDTH - 140, GAME_HEIGHT - 270, 32);
    g.lineStyle(2.5, PALETTE.goldAntique, 0.55);
    g.strokeRoundedRect(70, 180, GAME_WIDTH - 140, GAME_HEIGHT - 270, 32);

    // Tactical Retreat Gate on the left edge
    this.retreatGate = this.add.rectangle(88, GAME_HEIGHT / 2 + 20, 34, 150, PALETTE.jadeGlow, 0.35);
    this.retreatGate.setStrokeStyle(2, PALETTE.jadeGlow, 0.9);
    this.add.text(122, GAME_HEIGHT / 2 + 20, t('boss2RetreatGate', store.state.lang), {
      fontSize: '12px',
      color: HEX.jade,
      backgroundColor: '#0a1211cc',
      padding: { x: 6, y: 3 },
    }).setOrigin(0, 0.5);

    this.physics.world.setBounds(82, 190, GAME_WIDTH - 164, GAME_HEIGHT - 290);
    this.bolts = this.physics.add.group();
    this.enemyOrbs = this.physics.add.group();

    this.player = this.physics.add.sprite(290, GAME_HEIGHT / 2 + 30, 'player').setScale(1.12);
    this.player.setCollideWorldBounds(true);

    this.companion = this.physics.add.sprite(290, GAME_HEIGHT / 2 - 60, 'companion').setScale(1.1);
    this.companion.setCollideWorldBounds(true);
    this.add.text(290, GAME_HEIGHT / 2 - 106, t('hudCompanion', store.state.lang), {
      fontSize: '11px',
      color: HEX.jade,
    }).setOrigin(0.5);

    this.boss = this.physics.add.sprite(GAME_WIDTH - 290, GAME_HEIGHT / 2 + 20, 'boss_kimquang').setScale(1.3);
    this.boss.setCollideWorldBounds(true);
    this.bossShieldRing = this.add.circle(this.boss.x, this.boss.y, 76, PALETTE.goldBright, 0.14);
    this.bossShieldRing.setStrokeStyle(3, PALETTE.goldBright, 0.9);

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,J,K,L,SPACE,ONE') as Record<string, Phaser.Input.Keyboard.Key>;

    this.hud = new LandscapeHUD(this, 'boss2Badge', {
      onAttack: () => this.fireBolt('basic'),
      onSkill: () => this.fireBolt('skill'),
      onTalisman: () => this.fireBolt('tali'),
      onDash: () => this.dash(),
      onPill: () => this.usePill(),
      onToggleLang: () => this.hud.setObjective(t('boss2Obj', store.state.lang)),
    });
    this.hud.setObjective(t('boss2Obj', store.state.lang));
    this.hud.setBoss(t('boss2Name', store.state.lang), 1, 1);

    this.physics.add.overlap(this.bolts, this.boss, (_b, bolt) => {
      const b = bolt as Phaser.Physics.Arcade.Image;
      const dmg = (b.getData('dmg') as number) || 12;
      const isTali = Boolean(b.getData('tali'));
      b.destroy();
      this.damageBoss(dmg, isTali);
    });
    this.physics.add.overlap(this.player, this.enemyOrbs, (_p, orb) => {
      orb.destroy();
      this.damagePlayer(14);
    });

    sfx.bossRoar();
  }

  private fireBolt(kind: 'basic' | 'skill' | 'tali'): void {
    if (this.won || this.attackCd > 0) return;
    if (kind === 'tali') {
      if (store.state.talismans <= 0) {
        this.hud.showToast(store.state.lang === 'vi' ? 'Hết Phù! Né đòn hoặc Chạy Bo!' : 'No Talismans left!', 1.5);
        return;
      }
      store.state.talismans--;
      store.addExposure(7);
      sfx.talisman();
    } else if (kind === 'skill') {
      if (store.state.qi < 22) return;
      store.state.qi -= 22;
      store.addExposure(4);
      sfx.skill();
    } else {
      sfx.slash();
    }

    this.attackCd = kind === 'basic' ? 0.24 : 0.4;
    const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, this.boss.x, this.boss.y);
    const bolt = this.bolts.create(this.player.x, this.player.y, kind === 'tali' ? 'bolt_tali' : 'bolt_jade') as Phaser.Physics.Arcade.Image;
    bolt.setRotation(ang);
    bolt.setData('dmg', kind === 'tali' ? 46 : kind === 'skill' ? 24 : 13);
    bolt.setData('tali', kind === 'tali');
    this.physics.velocityFromRotation(ang, kind === 'tali' ? 580 : 510, bolt.body!.velocity);
    this.time.delayedCall(1800, () => bolt.active && bolt.destroy());
    this.hud.refresh();
  }

  private dash(): void {
    if (this.won || this.dashCd > 0) return;
    this.dashCd = 0.65;
    sfx.dash();
    store.state.dashCount++;
    const dir = new Phaser.Math.Vector2(this.player.body!.velocity.x, this.player.body!.velocity.y);
    if (dir.lengthSq() < 8) dir.set(this.player.flipX ? -1 : 1, 0);
    dir.normalize();
    this.tweens.add({
      targets: this.player,
      x: Phaser.Math.Clamp(this.player.x + dir.x * 165, 90, GAME_WIDTH - 100),
      y: Phaser.Math.Clamp(this.player.y + dir.y * 130, 200, GAME_HEIGHT - 115),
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

  private damageBoss(dmg: number, isTali: boolean): void {
    if (this.won) return;
    if (this.shieldHp > 0) {
      const shieldDmg = isTali ? dmg : dmg * 0.25;
      this.shieldHp = Math.max(0, this.shieldHp - shieldDmg);
      if (this.shieldHp <= 0) {
        sfx.shieldBreak();
        this.bossShieldRing.setVisible(false);
        this.cameras.main.shake(180, 0.01);
      } else {
        sfx.shieldBlock();
        if (!isTali) {
          this.hud.showToast(t('boss2ShieldHint', store.state.lang), 1.4);
        }
      }
      this.hud.setBoss(
        t('boss2Name', store.state.lang),
        this.bossHp / this.bossMaxHp,
        this.shieldHp / this.shieldMaxHp,
      );
      return;
    }

    sfx.hit();
    this.bossHp = Math.max(0, this.bossHp - dmg);
    this.boss.setTint(0xfff1a8);
    this.time.delayedCall(75, () => this.boss.active && this.boss.clearTint());
    this.hud.setBoss(t('boss2Name', store.state.lang), this.bossHp / this.bossMaxHp, 0);

    if (this.bossHp <= 0) {
      this.won = true;
      store.state.bossesDefeated++;
      store.state.spiritStones += 35;
      store.unlockChapter(2);
      store.state.stage = 'market';
      store.save();
      sfx.victory();
      this.hud.showToast(
        store.state.lang === 'vi'
          ? 'Hạ Kim Quang Sứ! Tiến tới Chương 2: Vạn An Thành & Chợ Tiên!'
          : 'Golden-Bell Envoy defeated! Entering Chapter 2: Van An City & Market!',
        2.2,
      );
      this.time.delayedCall(1700, () => this.scene.start('MarketScene'));
    }
  }

  private damagePlayer(dmg: number): void {
    if (this.won) return;
    sfx.hurt();
    store.state.hp = Math.max(0, store.state.hp - dmg);
    this.cameras.main.shake(110, 0.007);
    this.hud.refresh();
    if (store.state.hp <= 0) {
      this.tacticalRetreat();
    }
  }

  private tacticalRetreat(): void {
    store.state.retreatCount++;
    store.addExposure(-30);
    store.state.hp = Math.round(store.state.maxHp * 0.85);
    store.state.talismans = Math.max(store.state.talismans, 4);
    store.save();
    sfx.dash();
    this.scene.start('ValleyScene');
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    store.state.elapsedSeconds += dt;
    store.state.qi = Math.min(store.state.maxQi, store.state.qi + dt * 11);
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.dashCd = Math.max(0, this.dashCd - dt);
    this.hud.update(dt);
    this.hud.refresh();

    this.bossShieldRing.setPosition(this.boss.x, this.boss.y);
    if (this.won) return;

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

    if (Phaser.Input.Keyboard.JustDown(this.keys.J)) this.fireBolt('basic');
    if (Phaser.Input.Keyboard.JustDown(this.keys.K)) this.fireBolt('skill');
    if (Phaser.Input.Keyboard.JustDown(this.keys.L)) this.fireBolt('tali');
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.dash();
    if (Phaser.Input.Keyboard.JustDown(this.keys.ONE)) this.usePill();

    // Walk into left jade gate to execute a Tactical Retreat
    if (Phaser.Math.Distance.Between(this.player.x, this.player.y, this.retreatGate.x, this.retreatGate.y) < 52 && this.player.x < 120) {
      this.tacticalRetreat();
      return;
    }

    // Iron Echo companion AI: steadily orbits and strikes the boss!
    const cAng = Phaser.Math.Angle.Between(this.companion.x, this.companion.y, this.boss.x, this.boss.y);
    const cDist = Phaser.Math.Distance.Between(this.companion.x, this.companion.y, this.boss.x, this.boss.y);
    if (cDist > 125) {
      this.physics.velocityFromRotation(cAng, 185, this.companion.body!.velocity);
    } else {
      this.companion.setVelocity(0, 0);
    }
    this.compCd -= dt;
    if (this.compCd <= 0 && cDist < 170) {
      this.compCd = 1.2;
      this.damageBoss(9, false);
      const pulse = this.add.circle(this.boss.x, this.boss.y, 28, PALETTE.jadeGlow, 0.35);
      this.tweens.add({ targets: pulse, scale: 2, alpha: 0, duration: 240, onComplete: () => pulse.destroy() });
    }

    // Golden-Bell Envoy flying-sword orbs
    this.bossCd -= dt;
    if (this.bossCd <= 0) {
      this.bossCd = 1.75;
      const bAng = Phaser.Math.Angle.Between(this.boss.x, this.boss.y, this.player.x, this.player.y);
      for (let i = -2; i <= 2; i++) {
        const orb = this.enemyOrbs.create(this.boss.x, this.boss.y, 'bolt_gold') as Phaser.Physics.Arcade.Image;
        this.physics.velocityFromRotation(bAng + i * 0.25, 255, orb.body!.velocity);
        this.time.delayedCall(2700, () => orb.active && orb.destroy());
      }
    }
  }
}
