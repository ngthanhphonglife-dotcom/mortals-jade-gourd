import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { store, StoryStage } from '../core/state';
import { sfx } from '../core/audio';
import { registerGameTextures } from '../game/textures';
import { LandscapeHUD } from '../ui/hud';

interface ChapterSpec {
  stage: StoryStage;
  next: StoryStage;
  nextChapter: number;
  badgeEn: string;
  badgeVi: string;
  objEn: string;
  objVi: string;
  bossNameEn: string;
  bossNameVi: string;
  bossTex: string;
  bossHp: number;
  bgTop: number;
  bgBot: number;
  mode: 'spider' | 'farewell' | 'tribulation' | 'sanctum' | 'windchase' | 'heartdemon' | 'crimsonnet';
}

const SPECS: Partial<Record<StoryStage, ChapterSpec>> = {
  ch3_war: {
    stage: 'ch3_war', next: 'ch4_farewell', nextChapter: 5,
    badgeEn: 'CH 4 · RIGHTEOUS VS DEMONIC WAR (EP 22–46)',
    badgeVi: 'CH 4 · MA ĐẠO TRANH PHONG (TẬP 22–46)',
    objEn: 'Slay the Blood-Spider Boss! Watch out for your ambitious ally.',
    objVi: 'Hạ Huyết Ngọc Tri Chu! Cẩn trọng với đồng đội cùng hang.',
    bossNameEn: 'Blood-Jade Spider', bossNameVi: 'Huyết Ngọc Tri Chu',
    bossTex: 'boss_spider', bossHp: 260,
    bgTop: 0x1e1316, bgBot: 0x33191d, mode: 'spider',
  },
  ch4_farewell: {
    stage: 'ch4_farewell', next: 'ch5_core', nextChapter: 6,
    badgeEn: 'CH 5 · FAREWELL TO HOMELAND (EP 47–60)',
    badgeVi: 'CH 5 · TÁI BIỆT CỐ ĐỊA (TẬP 47–60)',
    objEn: 'Defeat the Gate Warden & cross the Sea-Portal to Star Sea!',
    objVi: 'Hạ Thủ Môn Tướng & vượt Truyền Tống Trận ra Loạn Tinh Hải!',
    bossNameEn: 'Demonic Gate Warden', bossNameVi: 'Ma Môn Thủ Tướng',
    bossTex: 'boss_kimquang', bossHp: 280,
    bgTop: 0x162126, bgBot: 0x26383b, mode: 'farewell',
  },
  ch5_core: {
    stage: 'ch5_core', next: 'ch7_sanctum', nextChapter: 7,
    badgeEn: 'CH 6 · STAR SEA & GOLDEN CORE (EP 61–76)',
    badgeVi: 'CH 6 · LOẠN TINH HẢI & KẾT ĐAN (TẬP 61–76)',
    objEn: 'Survive Tribulation Lightning & shatter the Core Guardian to ascend!',
    objVi: 'Vượt Lôi Kiếp & hạ Thủ Vệ Kiếp Vực để Kết Đan!',
    bossNameEn: 'Tribulation Avatar', bossNameVi: 'Lôi Kiếp Hóa Thân',
    bossTex: 'boss_wind', bossHp: 290,
    bgTop: 0x0f1f2b, bgBot: 0x1e4052, mode: 'tribulation',
  },
  ch7_sanctum: {
    stage: 'ch7_sanctum', next: 'ch8_outersea', nextChapter: 8,
    badgeEn: 'CH 7 · VOID-APEX SANCTUM (EP 77–124)',
    badgeVi: 'CH 7 · CỔ ĐIỆN VẠN HƯ (TẬP 77–124)',
    objEn: 'Sword Array & Beetle Swarm UNLOCKED! Finish the Sea-Beast (Ep 1 Loop!)',
    objVi: 'Mở KIẾM TRẬN & ĐÀN TRÙNG! Trảm Hải Thú Vương (khép vòng Tập 1!)',
    bossNameEn: 'Abyssal Sea-Beast (Loop Closed)', bossNameVi: 'Hải Thú Vương (Khép Vòng Tập 1)',
    bossTex: 'boss_seabeast', bossHp: 380,
    bgTop: 0x0d2129, bgBot: 0x194754, mode: 'sanctum',
  },
  ch8_outersea: {
    stage: 'ch8_outersea', next: 'ch9_heartdemon', nextChapter: 9,
    badgeEn: 'CH 8 · OUTER SEA STORM (EP 125–152)',
    badgeVi: 'CH 8 · NGOẠI HẢI PHONG VÂN (TẬP 125–152)',
    objEn: 'Thunder-Wind Wings ACTIVE! Out-dash the Wind-Demon & claim his wing feather.',
    objVi: 'CÁNH LÔI PHONG ĐÃ MỞ! Lướt né Phong Yêu & phản sát tốc độ cao.',
    bossNameEn: 'Gale-Wing Demon', bossNameVi: 'Phong Yêu Đại Tướng',
    bossTex: 'boss_wind', bossHp: 380,
    bgTop: 0x0f2624, bgBot: 0x1e4d45, mode: 'windchase',
  },
  ch9_heartdemon: {
    stage: 'ch9_heartdemon', next: 'ch10_crimsonnet', nextChapter: 10,
    badgeEn: 'CH 9 · RETURN & NASCENT SOUL (EP 153–176)',
    badgeVi: 'CH 9 · TRÙNG PHẢN & KẾT ANH (TẬP 153–176)',
    objEn: 'Defeat your Mirror Heart-Demon to reach NASCENT SOUL & awaken Silver Moon-Fox!',
    objVi: 'Trảm TÂM MA BẢN THÂN để lên NGUYÊN ANH & Ngân Hồ nhận chủ!',
    bossNameEn: 'Mirror Heart-Demon', bossNameVi: 'Tâm Ma Bản Thân',
    bossTex: 'player', bossHp: 400,
    bgTop: 0x1d162e, bgBot: 0x382657, mode: 'heartdemon',
  },
  ch10_crimsonnet: {
    stage: 'ch10_crimsonnet', next: 'victory', nextChapter: 10,
    badgeEn: 'CH 10 · CRIMSON-NET ARENA 10v10 (EP 177–205)',
    badgeVi: 'CH 10 · HUYẾT VÕNG TRẬN 10v10 (TẬP 177–205)',
    objEn: 'Break the Blood-Net Anchors with allies & Golden Lightning, then slay the Corpse Lord!',
    objVi: 'Cùng đồng minh phá Trụ Huyết Võng bằng Thần Lôi & trảm Thi Vương!',
    bossNameEn: 'Yin-Corpse Lord (Finale)', bossNameVi: 'Âm La Thi Vương (Trận Cuối)',
    bossTex: 'boss_corpse', bossHp: 520,
    bgTop: 0x260d12, bgBot: 0x47171f, mode: 'crimsonnet',
  },
};

export class ChapterScene extends Phaser.Scene {
  private spec!: ChapterSpec;
  private hud!: LandscapeHUD;
  private player!: Phaser.Physics.Arcade.Sprite;
  private companion!: Phaser.Physics.Arcade.Sprite;
  private fox?: Phaser.Physics.Arcade.Sprite;
  private swordBlades: Phaser.GameObjects.Image[] = [];
  private beetles: Phaser.GameObjects.Image[] = [];
  private allies: Phaser.Physics.Arcade.Sprite[] = [];
  private anchors: Phaser.Physics.Arcade.Sprite[] = [];
  private boss!: Phaser.Physics.Arcade.Sprite;
  private rivalBoss?: Phaser.Physics.Arcade.Sprite;
  private netRing?: Phaser.GameObjects.Arc;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private bolts!: Phaser.Physics.Arcade.Group;
  private enemyOrbs!: Phaser.Physics.Arcade.Group;

  private bossHp = 300;
  private attackCd = 0;
  private dashCd = 0;
  private bossCd = 1.4;
  private orbitAngle = 0;
  private passiveDmgCd = 0.6;
  private done = false;

  constructor() {
    super('ChapterScene');
  }

  init(data: { stage?: StoryStage }): void {
    const chosen = data?.stage ?? store.state.stage;
    this.spec = SPECS[chosen] ?? SPECS.ch3_war!;
  }

  create(): void {
    registerGameTextures(this);
    const s = store.state;
    const vi = s.lang === 'vi';
    s.stage = this.spec.stage;
    s.hp = s.maxHp;
    s.qi = s.maxQi;
    this.bossHp = this.spec.bossHp;
    this.done = false;
    this.swordBlades = [];
    this.beetles = [];
    this.allies = [];
    this.anchors = [];

    // Apply iconic artifact unlocks upon entering each milestone chapter
    if (this.spec.mode === 'sanctum') {
      store.ascendToTier('core');
      s.artifacts.swordArray = true;
      s.artifacts.swarm = true;
      s.artifacts.voidCauldron = true;
    } else if (this.spec.mode === 'windchase') {
      s.artifacts.thunderWings = true;
      s.karma.alliedSeaMaiden = true;
    } else if (this.spec.mode === 'crimsonnet') {
      store.ascendToTier('nascent');
      s.artifacts.moonFox = true;
      s.artifacts.divineBolt = true;
      s.karma.helpedThuyNhi = true;
    }
    store.save();

    // Backdrop gradient tailored to the chapter
    const g = this.add.graphics();
    g.fillGradientStyle(this.spec.bgTop, this.spec.bgTop, this.spec.bgBot, 0x0a1211, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Arena frame
    const accent = this.spec.mode === 'crimsonnet' ? PALETTE.crimsonBright : PALETTE.goldAntique;
    g.lineStyle(2.5, accent, 0.45);
    g.strokeRoundedRect(68, 134, GAME_WIDTH - 136, GAME_HEIGHT - 230, 22);

    if (this.spec.mode === 'crimsonnet') {
      this.netRing = this.add.circle(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 16, 260, PALETTE.crimson, 0.11);
      this.netRing.setStrokeStyle(3.5, PALETTE.crimsonBright, 0.85);
    }

    this.physics.world.setBounds(74, 140, GAME_WIDTH - 148, GAME_HEIGHT - 242);
    this.bolts = this.physics.add.group();
    this.enemyOrbs = this.physics.add.group();

    // Player
    this.player = this.physics.add.sprite(240, GAME_HEIGHT / 2 + 20, 'player').setScale(1.12);
    this.player.setCollideWorldBounds(true);

    // Iron Echo companion
    this.companion = this.physics.add.sprite(240, GAME_HEIGHT / 2 - 58, 'companion').setScale(1.0);
    this.companion.setCollideWorldBounds(true);

    // Silver Moon-Fox spirit companion (Ch.9+/10)
    if (s.artifacts.moonFox) {
      this.fox = this.physics.add.sprite(210, GAME_HEIGHT / 2 + 78, 'moon_fox').setScale(1.15);
    }

    // Orbiting Jade Bamboo Sword Array (Ch.7+)
    if (s.artifacts.swordArray) {
      for (let i = 0; i < 4; i++) {
        this.swordBlades.push(this.add.image(this.player.x, this.player.y, 'sword_blade').setScale(1.15));
      }
    }

    // Gold-Shell Beetle Swarm (Ch.7+)
    if (s.artifacts.swarm) {
      for (let i = 0; i < 5; i++) {
        this.beetles.push(this.add.image(this.player.x, this.player.y, 'beetle').setScale(1.1));
      }
    }

    // Main Boss
    const bossScale = this.spec.mode === 'sanctum' ? 1.55 : this.spec.mode === 'heartdemon' ? 1.5 : 1.35;
    this.boss = this.physics.add.sprite(GAME_WIDTH - 290, GAME_HEIGHT / 2 + 12, this.spec.bossTex).setScale(bossScale);
    this.boss.setCollideWorldBounds(true);
    if (this.spec.mode === 'heartdemon') this.boss.setTint(0xc28eff);

    // Faction Infighting rival boss in Sanctum (Ch.7!)
    if (this.spec.mode === 'sanctum') {
      this.rivalBoss = this.physics.add.sprite(GAME_WIDTH / 2 + 60, 240, 'boss_macsau').setScale(1.1).setTint(0xffa07a);
      this.rivalBoss.setCollideWorldBounds(true);
    }

    // Allies for Ch.4 (treacherous) & Ch.10 (10v10 Crimson-Net!)
    if (this.spec.mode === 'spider') {
      this.allies.push(this.physics.add.sprite(340, 240, 'ally').setScale(1.05));
    } else if (this.spec.mode === 'crimsonnet') {
      [[190, 230], [210, 500], [340, 210], [360, 520]].forEach(([ax, ay]) => {
        this.allies.push(this.physics.add.sprite(ax, ay, 'ally').setScale(0.95));
      });
      // 3 Blood-Net anchors to shatter
      [[640, 210], [640, 520], [880, 250]].forEach(([px, py]) => {
        const a = this.physics.add.sprite(px, py, 'pillar').setScale(0.92).setImmovable(true);
        a.setData('hp', 60);
        this.anchors.push(a);
      });
    }

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,J,K,L,SPACE,ONE') as Record<string, Phaser.Input.Keyboard.Key>;

    this.hud = new LandscapeHUD(
      this,
      vi ? this.spec.badgeVi : this.spec.badgeEn,
      {
        onAttack: () => this.fire('basic'),
        onSkill: () => this.fire('skill'),
        onTalisman: () => this.fire('tali'),
        onDash: () => this.dash(),
        onPill: () => this.usePill(),
        onToggleLang: () => {
          const isVi = store.state.lang === 'vi';
          this.hud.setBadge(isVi ? this.spec.badgeVi : this.spec.badgeEn);
          this.hud.setObjective(isVi ? this.spec.objVi : this.spec.objEn);
        },
      },
      true,
    );
    this.hud.setObjective(vi ? this.spec.objVi : this.spec.objEn);
    this.hud.setBoss(vi ? this.spec.bossNameVi : this.spec.bossNameEn, 1);

    this.physics.add.overlap(this.bolts, this.boss, (_b, bolt) => {
      const b = bolt as Phaser.Physics.Arcade.Image;
      const dmg = (b.getData('dmg') as number) || 14;
      b.destroy();
      const anchorAlive = this.anchors.some((a) => a.active);
      this.damageBoss(anchorAlive ? dmg * 0.45 : dmg);
    });
    this.anchors.forEach((a) => {
      this.physics.add.overlap(this.bolts, a, (_anc, bolt) => {
        if (!a.active) return;
        const b = bolt as Phaser.Physics.Arcade.Image;
        const dmg = (b.getData('dmg') as number) || 16;
        b.destroy();
        const hp = ((a.getData('hp') as number) || 40) - dmg;
        a.setData('hp', hp);
        sfx.hit();
        a.setTint(0xffc999);
        this.time.delayedCall(70, () => a.active && a.clearTint());
        if (hp <= 0) {
          a.destroy();
          sfx.shieldBreak();
          if (!this.anchors.some((x) => x.active)) {
            this.netRing?.setStrokeStyle(2, PALETTE.jadeGlow, 0.35);
            this.hud.showToast(
              store.state.lang === 'vi'
                ? 'Huyết Võng đã vỡ! Dồn sát thương trảm Thi Vương!'
                : 'Blood-Net shattered! Unleash everything on the Corpse Lord!',
              2.6,
            );
          }
        }
      });
    });

    this.physics.add.overlap(this.player, this.enemyOrbs, (_p, orb) => {
      orb.destroy();
      this.damagePlayer(13);
    });

    sfx.bossRoar();
  }

  private fire(kind: 'basic' | 'skill' | 'tali'): void {
    if (this.done || this.attackCd > 0) return;
    const s = store.state;
    if (kind === 'tali') {
      if (s.talismans <= 0) return;
      s.talismans--;
      store.addExposure(6);
      sfx.talisman();
    } else if (kind === 'skill') {
      if (s.qi < 20) return;
      s.qi -= 20;
      store.addExposure(4);
      sfx.skill();
      // Evil-Ward Golden Lightning AoE (Ch.9+/10)
      if (s.artifacts.divineBolt) {
        const boltFlash = this.add.circle(this.boss.x, this.boss.y, 110, PALETTE.goldBright, 0.4);
        this.tweens.add({ targets: boltFlash, scale: 1.5, alpha: 0, duration: 280, onComplete: () => boltFlash.destroy() });
        this.damageBoss(28);
      }
    } else {
      sfx.slash();
    }

    this.attackCd = kind === 'basic' ? 0.22 : 0.38;
    const target = this.anchors.find((a) => a.active) ?? this.boss;
    const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, target.x, target.y);
    const count = s.artifacts.swordArray && kind === 'basic' ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const spread = (i - (count - 1) / 2) * 0.16;
      const tex = kind === 'tali' ? 'bolt_tali' : s.artifacts.divineBolt && kind === 'skill' ? 'bolt_gold' : 'bolt_jade';
      const dmg = (kind === 'tali' ? 42 : kind === 'skill' ? 28 : 14) + s.atkBonus * 0.5;
      const bolt = this.bolts.create(this.player.x, this.player.y, tex) as Phaser.Physics.Arcade.Image;
      bolt.setRotation(ang + spread).setData('dmg', dmg);
      this.physics.velocityFromRotation(ang + spread, 580, bolt.body!.velocity);
      this.time.delayedCall(1700, () => bolt.active && bolt.destroy());
    }
    this.hud.refresh();
  }

  private dash(): void {
    if (this.done || this.dashCd > 0) return;
    const wings = store.state.artifacts.thunderWings;
    this.dashCd = wings ? 0.42 : 0.62;
    sfx.dash();
    store.state.dashCount++;
    const dir = new Phaser.Math.Vector2(this.player.body!.velocity.x, this.player.body!.velocity.y);
    if (dir.lengthSq() < 8) dir.set(1, 0);
    dir.normalize();
    const dist = wings ? 235 : 160;
    this.tweens.add({
      targets: this.player,
      x: Phaser.Math.Clamp(this.player.x + dir.x * dist, 85, GAME_WIDTH - 85),
      y: Phaser.Math.Clamp(this.player.y + dir.y * (dist * 0.78), 150, GAME_HEIGHT - 120),
      duration: 130,
    });
    if (wings) {
      const trail = this.add.circle(this.player.x, this.player.y, 26, PALETTE.jadeGlow, 0.38);
      this.tweens.add({ targets: trail, scale: 1.9, alpha: 0, duration: 250, onComplete: () => trail.destroy() });
    }
  }

  private usePill(): void {
    if (store.state.pills <= 0) return;
    store.state.pills--;
    store.state.hp = Math.min(store.state.maxHp, store.state.hp + 70);
    store.state.qi = store.state.maxQi;
    sfx.alchemy();
    this.hud.refresh();
  }

  private damageBoss(dmg: number): void {
    if (this.done) return;
    sfx.hit();
    this.bossHp = Math.max(0, this.bossHp - dmg);
    this.boss.setTint(0xffadad);
    this.time.delayedCall(65, () => this.boss.active && (this.spec.mode === 'heartdemon' ? this.boss.setTint(0xc28eff) : this.boss.clearTint()));
    const vi = store.state.lang === 'vi';
    this.hud.setBoss(vi ? this.spec.bossNameVi : this.spec.bossNameEn, this.bossHp / this.spec.bossHp);

    if (this.bossHp <= 0) {
      this.done = true;
      store.state.bossesDefeated++;
      store.state.spiritStones += 55;
      store.state.pills += 1;
      store.state.talismans += 3;
      store.unlockChapter(this.spec.nextChapter);
      if (this.spec.mode === 'tribulation') store.ascendToTier('core');
      if (this.spec.mode === 'heartdemon') {
        store.ascendToTier('nascent');
        store.state.artifacts.moonFox = true;
        store.state.artifacts.divineBolt = true;
      }
      store.state.stage = this.spec.next;
      store.save();
      sfx.victory();
      this.hud.showToast(
        vi ? `Chiến thắng! Mở khóa chương tiếp theo...` : `Victory! Advancing to next chapter...`,
        1.8,
      );
      this.time.delayedCall(1500, () => {
        if (this.spec.next === 'victory') {
          this.scene.start('VictoryScene');
        } else {
          this.scene.start('ChapterScene', { stage: this.spec.next });
        }
      });
    }
  }

  private damagePlayer(dmg: number): void {
    if (this.done) return;
    sfx.hurt();
    const shieldMul = store.state.artifacts.shieldCharm ? 0.8 : 1;
    store.state.hp = Math.max(0, store.state.hp - Math.round(dmg * shieldMul));
    this.cameras.main.shake(100, 0.007);
    this.hud.refresh();
    if (store.state.hp <= 0) {
      store.state.retreatCount++;
      store.addExposure(-20);
      store.state.hp = store.state.maxHp;
      store.save();
      this.scene.start('WorldMapScene');
    }
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    store.state.elapsedSeconds += dt;
    store.state.qi = Math.min(store.state.maxQi, store.state.qi + dt * 13);
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.dashCd = Math.max(0, this.dashCd - dt);
    this.orbitAngle += dt * 3.2;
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
    const moveSpd = store.state.artifacts.thunderWings ? 340 : 295;
    this.player.setVelocity(v.x * moveSpd, v.y * (moveSpd * 0.88));
    if (vx < -0.1) this.player.setFlipX(true);
    if (vx > 0.1) this.player.setFlipX(false);

    if (Phaser.Input.Keyboard.JustDown(this.keys.J)) this.fire('basic');
    if (Phaser.Input.Keyboard.JustDown(this.keys.K)) this.fire('skill');
    if (Phaser.Input.Keyboard.JustDown(this.keys.L)) this.fire('tali');
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.dash();
    if (Phaser.Input.Keyboard.JustDown(this.keys.ONE)) this.usePill();

    // Orbiting Jade Swords & Gold-Shell Beetles visual + passive chip damage
    this.swordBlades.forEach((b, i) => {
      const a = this.orbitAngle + (i * Math.PI * 2) / this.swordBlades.length;
      b.setPosition(this.player.x + Math.cos(a) * 62, this.player.y + Math.sin(a) * 48).setRotation(a + Math.PI / 2);
    });
    this.beetles.forEach((b, i) => {
      const a = -this.orbitAngle * 1.3 + (i * Math.PI * 2) / this.beetles.length;
      b.setPosition(this.boss.x + Math.cos(a) * 84, this.boss.y + Math.sin(a) * 66);
    });

    // Iron Echo & Moon-Fox follow
    const cAng = Phaser.Math.Angle.Between(this.companion.x, this.companion.y, this.player.x - 56, this.player.y - 44);
    this.physics.velocityFromRotation(cAng, 210, this.companion.body!.velocity);
    if (this.fox) {
      this.fox.setPosition(this.player.x - 42, this.player.y + 52 + Math.sin(this.orbitAngle * 1.5) * 6);
    }

    // Periodic ally / artifact / rival-boss chip damage
    this.passiveDmgCd -= dt;
    if (this.passiveDmgCd <= 0) {
      this.passiveDmgCd = 1.15;
      const chip =
        (store.state.artifacts.ironEcho ? 6 : 0) +
        (store.state.artifacts.swarm ? 7 : 0) +
        (store.state.artifacts.moonFox ? 9 : 0) +
        this.allies.length * 4 +
        (this.rivalBoss ? 6 : 0);
      if (chip > 0) this.damageBoss(chip);
      if (this.fox) {
        const mb = this.bolts.create(this.fox.x, this.fox.y, 'bolt_moon') as Phaser.Physics.Arcade.Image;
        const ma = Phaser.Math.Angle.Between(this.fox.x, this.fox.y, this.boss.x, this.boss.y);
        mb.setData('dmg', 12);
        this.physics.velocityFromRotation(ma, 520, mb.body!.velocity);
        this.time.delayedCall(1400, () => mb.active && mb.destroy());
      }
    }

    // Boss movement flavor
    const bAng = Phaser.Math.Angle.Between(this.boss.x, this.boss.y, this.player.x, this.player.y);
    if (this.spec.mode === 'heartdemon') {
      // Mirrors opposite of player's Y to feel uncanny!
      this.boss.y = Phaser.Math.Linear(this.boss.y, GAME_HEIGHT - this.player.y, dt * 1.8);
      this.boss.x = Phaser.Math.Linear(this.boss.x, Math.max(660, GAME_WIDTH - this.player.x), dt * 1.5);
    } else if (this.spec.mode === 'windchase') {
      this.physics.velocityFromRotation(bAng, 145, this.boss.body!.velocity);
    }

    // Boss attack patterns + tribulation lightning ring
    this.bossCd -= dt;
    if (this.bossCd <= 0) {
      this.bossCd = this.spec.mode === 'windchase' ? 1.3 : 1.75;
      const spreadCount = this.spec.mode === 'crimsonnet' ? 2 : 1;
      for (let i = -spreadCount; i <= spreadCount; i++) {
        const orb = this.enemyOrbs.create(this.boss.x, this.boss.y, 'bolt_poison') as Phaser.Physics.Arcade.Image;
        if (this.spec.mode === 'tribulation') orb.setTint(0x7bd1e6);
        if (this.spec.mode === 'crimsonnet') orb.setTint(0xef5a4d);
        this.physics.velocityFromRotation(bAng + i * 0.28, 250, orb.body!.velocity);
        this.time.delayedCall(2800, () => orb.active && orb.destroy());
      }
      if (this.spec.mode === 'tribulation' || this.spec.mode === 'crimsonnet') {
        const rx = this.player.x;
        const ry = this.player.y;
        const ring = this.add.circle(rx, ry, 58, this.spec.mode === 'tribulation' ? 0x7bd1e6 : PALETTE.crimson, 0.22);
        ring.setStrokeStyle(2.5, this.spec.mode === 'tribulation' ? 0xffffff : PALETTE.crimsonBright, 0.9);
        this.time.delayedCall(780, () => {
          if (!this.done && Phaser.Math.Distance.Between(this.player.x, this.player.y, rx, ry) < 58) {
            this.damagePlayer(16);
          }
          ring.destroy();
        });
      }
    }
  }
}
