import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { store } from '../core/state';
import { sfx } from '../core/audio';
import { LandscapeHUD } from '../ui/hud';

interface NpcEntity {
  sprite: Phaser.GameObjects.Image;
  label: Phaser.GameObjects.Text;
  id: 'vo' | 'le' | 'mac';
}

export class ValleyScene extends Phaser.Scene {
  private hud!: LandscapeHUD;
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private herbs: Phaser.GameObjects.Image[] = [];
  private npcs: NpcEntity[] = [];
  private pavilion!: Phaser.GameObjects.Image;
  private promptText!: Phaser.GameObjects.Text;
  private dashCd = 0;

  // Dew-Jade Gourd Alchemy modal
  private gourdModal?: Phaser.GameObjects.Container;
  private modalOpen = false;
  private modalInfo!: Phaser.GameObjects.Text;
  private modalRipenBtn!: Phaser.GameObjects.Text;
  private modalBrewBtn!: Phaser.GameObjects.Text;
  private modalTaliBtn!: Phaser.GameObjects.Text;

  constructor() {
    super('ValleyScene');
  }

  create(): void {
    store.state.stage = 'valley';
    store.save();

    // Lush misty valley floor (ink-wash moss green + warm stone path)
    const g = this.add.graphics();
    g.fillGradientStyle(0x182b24, 0x182b24, 0x243d32, 0x14241e, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Subtle stone path leading right to Eastern Pavilion
    g.fillStyle(0x4a463a, 0.52);
    g.fillRoundedRect(120, 340, 1040, 94, 42);
    g.fillRoundedRect(540, 160, 120, 420, 42);

    // Courtyard pond
    g.fillStyle(0x143d47, 0.85);
    g.fillEllipse(290, 500, 210, 105);
    g.lineStyle(2, 0x52e0a8, 0.3);
    g.strokeEllipse(290, 500, 210, 105);

    // Decorative bamboo clusters framing the horizon
    const bambooPos = [
      [110, 170], [180, 200], [320, 155], [440, 175],
      [760, 165], [880, 190], [1160, 220], [1080, 520],
      [150, 560], [430, 565],
    ];
    for (const [bx, by] of bambooPos) {
      this.add.image(bx, by, 'bamboo').setScale(1.15).setDepth(by * 0.1);
    }

    // Spirit herb patches
    const herbSpots = [
      [250, 290], [430, 480], [640, 240], [740, 470], [920, 280],
    ];
    this.herbs = [];
    for (const [hx, hy] of herbSpots) {
      const h = this.add.image(hx, hy, 'herb').setScale(1.05).setDepth(hy * 0.1);
      this.tweens.add({ targets: h, y: hy - 6, duration: 1300 + hx, yoyo: true, repeat: -1 });
      this.herbs.push(h);
    }

    // Eastern Pavilion (Boss 1 entrance)
    this.pavilion = this.add.image(GAME_WIDTH - 165, 360, 'pavilion').setScale(1.45).setDepth(36);
    this.add.text(GAME_WIDTH - 165, 444, store.state.lang === 'vi' ? 'Đông Đình' : 'Eastern Pavilion', {
      fontSize: '14px',
      color: HEX.goldBright,
      backgroundColor: '#0a1211bb',
      padding: { x: 8, y: 3 },
    }).setOrigin(0.5);

    // NPCs
    this.npcs = [
      this.spawnNpc(260, 385, 'npc_vo', 'npcVoPhiVu', 'vo'),
      this.spawnNpc(500, 285, 'npc_le', 'npcLeThiet', 'le'),
      this.spawnNpc(950, 375, 'boss_macsau', 'npcMacSau', 'mac'),
    ];

    this.physics.world.setBounds(60, 120, GAME_WIDTH - 120, GAME_HEIGHT - 210);
    this.player = this.physics.add.sprite(190, 390, 'player').setScale(1.08);
    this.player.setCollideWorldBounds(true);

    this.promptText = this.add.text(0, 0, '', {
      fontSize: '13px',
      color: '#ffffff',
      backgroundColor: '#0a1211dd',
      padding: { x: 8, y: 4 },
    }).setOrigin(0.5).setDepth(450).setVisible(false);

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,E,SPACE,ONE,TWO,J') as Record<string, Phaser.Input.Keyboard.Key>;

    this.hud = new LandscapeHUD(this, 'valleyBadge', {
      onAttack: () => this.interact(),
      onDash: () => this.dash(),
      onPill: () => this.usePill(),
      onGourd: () => this.toggleGourdModal(),
      onInteract: () => this.interact(),
      onToggleLang: () => this.updateObjective(),
    });
    this.updateObjective();
    this.buildGourdModal();
    this.hud.refresh();
  }

  private spawnNpc(
    x: number,
    y: number,
    tex: string,
    nameKey: Parameters<typeof t>[0],
    id: 'vo' | 'le' | 'mac',
  ): NpcEntity {
    const scale = id === 'mac' ? 0.92 : 1.02;
    const sprite = this.add.image(x, y, tex).setScale(scale).setDepth(y * 0.1);
    const label = this.add.text(x, y - 52, t(nameKey, store.state.lang), {
      fontSize: '13px',
      color: id === 'mac' ? HEX.poison : HEX.goldBright,
      backgroundColor: '#0a1211bb',
      padding: { x: 6, y: 2 },
    }).setOrigin(0.5).setDepth(y * 0.1 + 1);
    return { sprite, label, id };
  }

  private buildGourdModal(): void {
    const c = this.add.container(GAME_WIDTH / 2, GAME_HEIGHT / 2).setDepth(700).setVisible(false);
    const dim = this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.55).setInteractive();
    const box = this.add.rectangle(0, 0, 560, 350, 0x101e1c, 0.96);
    box.setStrokeStyle(2.5, PALETTE.goldBright, 0.85);

    const title = this.add.text(0, -135, t('gourdTitle', store.state.lang), {
      fontSize: '20px',
      color: HEX.goldBright,
      fontStyle: 'bold',
    }).setOrigin(0.5);
    const tip = this.add.text(0, -96, t('gourdTip', store.state.lang), {
      fontSize: '13px',
      color: HEX.paperMuted,
      align: 'center',
      wordWrap: { width: 490 },
    }).setOrigin(0.5);

    this.modalInfo = this.add.text(0, -52, '', {
      fontSize: '15px',
      color: HEX.jade,
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.modalRipenBtn = this.makeModalBtn(0, 0, PALETTE.jadeDeep, () => this.doRipen());
    this.modalBrewBtn = this.makeModalBtn(0, 58, 0x4b2f66, () => this.doBrew());
    this.modalTaliBtn = this.makeModalBtn(0, 114, 0x7a5718, () => this.doDrawTali());

    const closeBtn = this.add.text(230, -142, '✕', {
      fontSize: '22px',
      color: HEX.paperWarm,
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    closeBtn.on('pointerdown', () => this.toggleGourdModal(false));

    c.add([dim, box, title, tip, this.modalInfo, this.modalRipenBtn, this.modalBrewBtn, this.modalTaliBtn, closeBtn]);
    this.gourdModal = c;
  }

  private makeModalBtn(x: number, y: number, color: number, action: () => void): Phaser.GameObjects.Text {
    const bg = this.add.text(x, y, '', {
      fontSize: '15px',
      color: '#ffffff',
      backgroundColor: `#${color.toString(16).padStart(6, '0')}`,
      padding: { x: 22, y: 11 },
      fontStyle: 'bold',
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    bg.on('pointerdown', action);
    return bg;
  }

  private toggleGourdModal(force?: boolean): void {
    this.modalOpen = force !== undefined ? force : !this.modalOpen;
    this.gourdModal?.setVisible(this.modalOpen);
    if (this.modalOpen) {
      sfx.click();
      this.refreshGourdModal();
    }
  }

  private refreshGourdModal(): void {
    const s = store.state;
    const lang = s.lang;
    this.modalInfo.setText(
      `${t('hudDew', lang)}: ${s.dewCharges}   ·   ${t('hudHerbs', lang)}: ${s.herbs}   ·   ${t('hudPills', lang)}: ${s.pills}   ·   ${t('hudTali', lang)}: ${s.talismans}   ·   ${t('realmQi', lang)}${s.realmLevel}`,
    );
    this.modalRipenBtn.setText(s.dewCharges > 0 ? t('gourdBtnRipen', lang) : t('gourdBtnNeedDew', lang));
    this.modalBrewBtn.setText(s.herbs >= 2 ? t('gourdBtnBrew', lang) : t('gourdBtnNeedHerb', lang));
    this.modalTaliBtn.setText(s.herbs >= 1 ? t('gourdBtnTali', lang) : t('gourdBtnNeedHerb', lang));
  }

  private doRipen(): void {
    const s = store.state;
    if (s.dewCharges <= 0) return;
    s.dewCharges--;
    s.herbs += 2;
    s.herbsHarvested += 2;
    sfx.dew();
    store.save();
    this.refreshGourdModal();
    this.hud.refresh();
    this.updateObjective();
  }

  private doBrew(): void {
    const s = store.state;
    if (s.herbs < 2) return;
    s.herbs -= 2;
    s.pills++;
    s.pillsCrafted++;
    s.realmLevel = Math.min(6, s.realmLevel + 1);
    s.maxHp += 15;
    s.hp = s.maxHp;
    s.qi = s.maxQi;
    sfx.alchemy();
    store.save();
    this.refreshGourdModal();
    this.hud.refresh();
    this.updateObjective();
  }

  private doDrawTali(): void {
    const s = store.state;
    if (s.herbs < 1) return;
    s.herbs -= 1;
    s.talismans += 2;
    sfx.pickup();
    store.save();
    this.refreshGourdModal();
    this.hud.refresh();
  }

  private usePill(): void {
    const s = store.state;
    if (s.pills <= 0) return;
    s.pills--;
    s.hp = Math.min(s.maxHp, s.hp + 55);
    s.qi = s.maxQi;
    s.poisonSeconds = Math.min(240, s.poisonSeconds + 45);
    sfx.alchemy();
    store.save();
    this.hud.refresh();
    this.hud.showToast(s.lang === 'vi' ? 'Uống đan dược: +55 Sinh Lực, kìm độc!' : 'Pill consumed: +55 HP, poison slowed!');
  }

  private dash(): void {
    if (this.modalOpen || this.dashCd > 0) return;
    this.dashCd = 0.6;
    sfx.dash();
    store.state.dashCount++;
    const vx = this.player.body!.velocity.x;
    const vy = this.player.body!.velocity.y;
    const dir = new Phaser.Math.Vector2(vx, vy);
    if (dir.lengthSq() < 5) dir.set(this.player.flipX ? -1 : 1, 0);
    dir.normalize();
    this.tweens.add({
      targets: this.player,
      x: Phaser.Math.Clamp(this.player.x + dir.x * 140, 70, GAME_WIDTH - 70),
      y: Phaser.Math.Clamp(this.player.y + dir.y * 120, 130, GAME_HEIGHT - 100),
      duration: 140,
    });
  }

  private interact(): void {
    if (this.modalOpen) return;
    const px = this.player.x;
    const py = this.player.y;

    // 1. Check herbs
    for (const h of this.herbs) {
      if (h.active && Phaser.Math.Distance.Between(px, py, h.x, h.y) < 76) {
        h.destroy();
        store.state.herbs += 1;
        store.state.herbsHarvested += 1;
        sfx.pickup();
        store.save();
        this.hud.refresh();
        this.updateObjective();
        this.hud.showToast(store.state.lang === 'vi' ? '+1 Linh Thảo!' : '+1 Spirit Herb!', 1.4);
        return;
      }
    }

    // 2. Check NPCs
    for (const npc of this.npcs) {
      if (Phaser.Math.Distance.Between(px, py, npc.sprite.x, npc.sprite.y) < 92) {
        sfx.click();
        if (npc.id === 'vo') {
          this.hud.showToast(t('npcVoPhiVuLine', store.state.lang), 4.2);
        } else if (npc.id === 'le') {
          this.hud.showToast(t('npcLeThietLine', store.state.lang), 4.2);
        } else if (npc.id === 'mac') {
          if (!store.state.talkedMacSau) {
            store.state.talkedMacSau = true;
            store.state.poisonActive = true;
            store.state.poisonSeconds = 180;
            store.state.dewCharges = Math.max(store.state.dewCharges, 3);
            store.save();
            this.hud.refresh();
            this.updateObjective();
            this.hud.showToast(t('npcMacSauIntro', store.state.lang), 4.6);
          } else if (store.state.realmLevel >= 4 && store.state.pills >= 1) {
            this.hud.showToast(t('npcMacSauReady', store.state.lang), 3.4);
          } else {
            this.hud.showToast(t('valleyNotReady', store.state.lang), 3.2);
          }
        }
        return;
      }
    }

    // 3. Check Eastern Pavilion entrance
    if (Phaser.Math.Distance.Between(px, py, this.pavilion.x, this.pavilion.y + 30) < 120) {
      if (store.state.realmLevel >= 4 && store.state.pills >= 1) {
        sfx.bossRoar();
        store.state.stage = 'boss_macsau';
        store.save();
        this.scene.start('MacSauScene');
      } else {
        sfx.click();
        this.hud.showToast(t('valleyNotReady', store.state.lang), 3.2);
      }
    }
  }

  private updateObjective(): void {
    const s = store.state;
    const lang = s.lang;
    if (!s.talkedMacSau) {
      this.hud.setObjective(t('valleyObj1', lang));
    } else if (s.realmLevel < 4) {
      this.hud.setObjective(t('valleyObj2', lang));
    } else {
      this.hud.setObjective(t('valleyObj4', lang));
    }
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    store.state.elapsedSeconds += dt;
    this.dashCd = Math.max(0, this.dashCd - dt);
    this.hud.update(dt);

    if (store.state.poisonActive) {
      store.state.poisonSeconds = Math.max(0, store.state.poisonSeconds - dt);
      if (store.state.poisonSeconds <= 0) {
        store.state.hp = Math.max(10, store.state.hp - dt * 4);
      }
      this.hud.refresh();
    }

    if (this.modalOpen) {
      this.player.setVelocity(0, 0);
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
    this.player.setVelocity(v.x * 265, v.y * 235);
    this.player.setDepth(this.player.y * 0.1 + 0.5);
    if (vx < -0.1) this.player.setFlipX(true);
    if (vx > 0.1) this.player.setFlipX(false);

    if (Phaser.Input.Keyboard.JustDown(this.keys.E) || Phaser.Input.Keyboard.JustDown(this.keys.J)) this.interact();
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.dash();
    if (Phaser.Input.Keyboard.JustDown(this.keys.ONE)) this.usePill();
    if (Phaser.Input.Keyboard.JustDown(this.keys.TWO)) this.toggleGourdModal();

    // Dynamic contextual prompt above nearest interactable
    let shown = false;
    for (const h of this.herbs) {
      if (h.active && Phaser.Math.Distance.Between(this.player.x, this.player.y, h.x, h.y) < 76) {
        this.promptText.setPosition(h.x, h.y - 34).setText(t('valleyPromptHarvest', store.state.lang)).setVisible(true);
        shown = true;
        break;
      }
    }
    if (!shown) {
      for (const npc of this.npcs) {
        if (Phaser.Math.Distance.Between(this.player.x, this.player.y, npc.sprite.x, npc.sprite.y) < 92) {
          this.promptText.setPosition(npc.sprite.x, npc.sprite.y - 78).setText(t('valleyPromptTalk', store.state.lang)).setVisible(true);
          shown = true;
          break;
        }
      }
    }
    if (!shown && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.pavilion.x, this.pavilion.y + 30) < 120) {
      this.promptText
        .setPosition(this.pavilion.x, this.pavilion.y - 72)
        .setText(t('valleyPromptPavilion', store.state.lang))
        .setVisible(true);
      shown = true;
    }
    if (!shown) this.promptText.setVisible(false);
  }
}
