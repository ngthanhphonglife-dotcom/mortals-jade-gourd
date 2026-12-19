import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { realmDisplayName, store } from '../core/state';
import { sfx } from '../core/audio';

export interface HudCallbacks {
  onAttack?: () => void;
  onSkill?: () => void;
  onTalisman?: () => void;
  onDash?: () => void;
  onPill?: () => void;
  onGourd?: () => void;
  onInteract?: () => void;
  onToggleLang?: () => void;
}

/**
 * Shared 16:9 Landscape HUD + Virtual Joystick + Thumb Action Arc + Map shortcut.
 */
export class LandscapeHUD {
  private scene: Phaser.Scene;
  private cb: HudCallbacks;
  private root: Phaser.GameObjects.Container;

  private hpBar!: Phaser.GameObjects.Rectangle;
  private qiBar!: Phaser.GameObjects.Rectangle;
  private expBar!: Phaser.GameObjects.Rectangle;
  private realmText!: Phaser.GameObjects.Text;
  private objText!: Phaser.GameObjects.Text;
  private poisonText!: Phaser.GameObjects.Text;
  private invText!: Phaser.GameObjects.Text;
  private bossContainer!: Phaser.GameObjects.Container;
  private bossNameText!: Phaser.GameObjects.Text;
  private bossHpBar!: Phaser.GameObjects.Rectangle;
  private bossShieldBar!: Phaser.GameObjects.Rectangle;
  private toastContainer!: Phaser.GameObjects.Container;
  private toastText!: Phaser.GameObjects.Text;
  private toastTimer = 0;

  joyVector = new Phaser.Math.Vector2(0, 0);
  private joyBase!: Phaser.GameObjects.Arc;
  private joyKnob!: Phaser.GameObjects.Arc;
  private joyPointerId: number | null = null;
  private joyOrigin = new Phaser.Math.Vector2(118, GAME_HEIGHT - 122);
  private langBtnText!: Phaser.GameObjects.Text;
  private muteBtnText!: Phaser.GameObjects.Text;
  private badgeText!: Phaser.GameObjects.Text;
  private badgeFixed?: string;
  private badgeKey?: Parameters<typeof t>[0];
  private buttonLabels: { btn: Phaser.GameObjects.Text; key: Parameters<typeof t>[0] }[] = [];

  constructor(scene: Phaser.Scene, badge: Parameters<typeof t>[0] | string, cb: HudCallbacks, isRawBadge = false) {
    this.scene = scene;
    this.cb = cb;
    if (isRawBadge) this.badgeFixed = badge;
    else this.badgeKey = badge as Parameters<typeof t>[0];
    this.root = scene.add.container(0, 0).setDepth(500).setScrollFactor(0);

    this.buildTopBar();
    this.buildBossBar();
    this.buildBottomControls();
    this.buildToast();
    this.refresh();

    // Shortcut M -> World Map
    this.scene.input.keyboard?.on('keydown-M', () => {
      sfx.click();
      this.scene.scene.start('WorldMapScene');
    });
  }

  private buildTopBar(): void {
    const lang = store.state.lang;

    const tlBg = this.scene.add.rectangle(160, 56, 290, 88, PALETTE.inkDeep, 0.72);
    tlBg.setStrokeStyle(1.5, PALETTE.goldAntique, 0.55);
    this.root.add(tlBg);

    this.realmText = this.scene.add.text(30, 22, '', {
      fontSize: '14px',
      color: HEX.goldBright,
      fontStyle: 'bold',
    });
    this.root.add(this.realmText);

    const hpBg = this.scene.add.rectangle(178, 52, 200, 14, 0x261515, 0.95);
    this.hpBar = this.scene.add.rectangle(78, 52, 200, 12, PALETTE.crimsonBright, 1).setOrigin(0, 0.5);
    const hpLbl = this.scene.add.text(30, 44, t('hudHp', lang), { fontSize: '12px', color: HEX.paperWarm });
    const qiBg = this.scene.add.rectangle(178, 72, 200, 12, 0x102826, 0.95);
    this.qiBar = this.scene.add.rectangle(78, 72, 200, 10, PALETTE.jadeGlow, 1).setOrigin(0, 0.5);
    const qiLbl = this.scene.add.text(30, 64, t('hudQi', lang), { fontSize: '12px', color: HEX.jade });
    this.root.add([hpBg, this.hpBar, hpLbl, qiBg, this.qiBar, qiLbl]);

    this.poisonText = this.scene.add.text(28, 106, '', {
      fontSize: '13px',
      color: HEX.poison,
      backgroundColor: '#1a1026cc',
      padding: { x: 8, y: 4 },
    });
    this.root.add(this.poisonText);

    // Top-center objective
    const tcBg = this.scene.add.rectangle(GAME_WIDTH / 2, 42, 496, 56, PALETTE.inkDeep, 0.7);
    tcBg.setStrokeStyle(1, PALETTE.jadeGlow, 0.38);
    this.badgeText = this.scene.add.text(
      GAME_WIDTH / 2,
      26,
      this.badgeFixed ?? t(this.badgeKey!, lang),
      { fontSize: '12px', color: HEX.jade, fontStyle: 'bold' },
    ).setOrigin(0.5);
    this.objText = this.scene.add.text(GAME_WIDTH / 2, 50, '', {
      fontSize: '13px',
      color: HEX.paperWarm,
      align: 'center',
      wordWrap: { width: 478 },
    }).setOrigin(0.5);
    this.root.add([tcBg, this.badgeText, this.objText]);

    // Top-right panel
    const trBg = this.scene.add.rectangle(GAME_WIDTH - 170, 56, 310, 88, PALETTE.inkDeep, 0.72);
    trBg.setStrokeStyle(1.5, PALETTE.goldAntique, 0.55);
    this.root.add(trBg);

    const expLbl = this.scene.add.text(GAME_WIDTH - 310, 22, t('hudExposure', lang), {
      fontSize: '12px',
      color: HEX.gold,
      fontStyle: 'bold',
    });
    const expBg = this.scene.add.rectangle(GAME_WIDTH - 115, 29, 130, 12, 0x221d12, 0.95);
    this.expBar = this.scene.add.rectangle(GAME_WIDTH - 180, 29, 30, 10, PALETTE.goldBright, 1).setOrigin(0, 0.5);
    this.invText = this.scene.add.text(GAME_WIDTH - 310, 48, '', {
      fontSize: '12px',
      color: HEX.paperWarm,
    });
    this.root.add([expLbl, expBg, this.expBar, this.invText]);

    this.langBtnText = this.scene.add.text(GAME_WIDTH - 310, 74, '', {
      fontSize: '12px',
      color: HEX.goldBright,
    }).setInteractive({ useHandCursor: true });
    this.langBtnText.on('pointerdown', () => {
      sfx.click();
      store.state.lang = store.state.lang === 'en' ? 'vi' : 'en';
      store.save();
      this.cb.onToggleLang?.();
      this.refresh();
    });

    this.muteBtnText = this.scene.add.text(GAME_WIDTH - 220, 74, '', {
      fontSize: '12px',
      color: HEX.paperMuted,
    }).setInteractive({ useHandCursor: true });
    this.muteBtnText.on('pointerdown', () => {
      store.state.muted = !store.state.muted;
      if (!store.state.muted) sfx.click();
      store.save();
      this.refresh();
    });

    const mapBtn = this.scene.add.text(GAME_WIDTH - 108, 74, '[ MAP ]', {
      fontSize: '12px',
      color: HEX.jade,
      fontStyle: 'bold',
    }).setInteractive({ useHandCursor: true });
    mapBtn.on('pointerdown', () => {
      sfx.click();
      this.scene.scene.start('WorldMapScene');
    });

    this.root.add([this.langBtnText, this.muteBtnText, mapBtn]);
  }

  private buildBossBar(): void {
    this.bossContainer = this.scene.add.container(GAME_WIDTH / 2, 106).setVisible(false);
    const bg = this.scene.add.rectangle(0, 0, 520, 40, PALETTE.inkDeep, 0.82);
    bg.setStrokeStyle(1.5, PALETTE.crimsonBright, 0.72);
    this.bossNameText = this.scene.add.text(0, -10, '', {
      fontSize: '13px',
      color: HEX.paperWarm,
      fontStyle: 'bold',
    }).setOrigin(0.5);
    const hpBg = this.scene.add.rectangle(0, 8, 480, 12, 0x261010, 0.95);
    this.bossHpBar = this.scene.add.rectangle(-240, 8, 480, 10, PALETTE.crimsonBright, 1).setOrigin(0, 0.5);
    this.bossShieldBar = this.scene.add.rectangle(-240, 16, 480, 4, PALETTE.goldBright, 0.95).setOrigin(0, 0.5).setVisible(false);
    this.bossContainer.add([bg, this.bossNameText, hpBg, this.bossHpBar, this.bossShieldBar]);
    this.root.add(this.bossContainer);
  }

  private buildBottomControls(): void {
    this.joyBase = this.scene.add.circle(this.joyOrigin.x, this.joyOrigin.y, 64, PALETTE.inkDeep, 0.42);
    this.joyBase.setStrokeStyle(2, PALETTE.goldAntique, 0.45);
    this.joyKnob = this.scene.add.circle(this.joyOrigin.x, this.joyOrigin.y, 26, PALETTE.jadeGlow, 0.5);
    this.joyKnob.setStrokeStyle(2, 0xffffff, 0.55);
    this.root.add([this.joyBase, this.joyKnob]);

    this.scene.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      if (p.x < GAME_WIDTH * 0.34 && p.y > GAME_HEIGHT * 0.48 && this.joyPointerId === null) {
        this.joyPointerId = p.id;
        this.updateJoy(p.x, p.y);
      }
    });
    this.scene.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (p.id === this.joyPointerId) this.updateJoy(p.x, p.y);
    });
    const resetJoy = (p: Phaser.Input.Pointer) => {
      if (p.id === this.joyPointerId) {
        this.joyPointerId = null;
        this.joyVector.set(0, 0);
        this.joyKnob.setPosition(this.joyOrigin.x, this.joyOrigin.y);
      }
    };
    this.scene.input.on('pointerup', resetJoy);
    this.scene.input.on('pointerupoutside', resetJoy);

    this.addActionBtn(GAME_WIDTH / 2 - 96, GAME_HEIGHT - 62, 34, 0x3b2c4e, 'touchPill', () => this.cb.onPill?.());
    this.addActionBtn(GAME_WIDTH / 2, GAME_HEIGHT - 62, 38, PALETTE.jadeDeep, 'touchGourd', () => this.cb.onGourd?.());
    this.addActionBtn(GAME_WIDTH / 2 + 96, GAME_HEIGHT - 62, 34, 0x4c4028, 'touchUse', () => this.cb.onInteract?.());

    this.addActionBtn(GAME_WIDTH - 108, GAME_HEIGHT - 102, 46, PALETTE.crimson, 'touchAtk', () => this.cb.onAttack?.());
    this.addActionBtn(GAME_WIDTH - 208, GAME_HEIGHT - 74, 36, PALETTE.jadeDeep, 'touchSkill', () => this.cb.onSkill?.());
    this.addActionBtn(GAME_WIDTH - 196, GAME_HEIGHT - 166, 36, 0x8d671b, 'touchTali', () => this.cb.onTalisman?.());
    this.addActionBtn(GAME_WIDTH - 96, GAME_HEIGHT - 208, 36, 0x245666, 'touchDash', () => this.cb.onDash?.());

    const hint = this.scene.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 14, t('controlsHint', store.state.lang), {
      fontSize: '11px',
      color: HEX.paperMuted,
    }).setOrigin(0.5).setAlpha(0.75);
    this.buttonLabels.push({ btn: hint, key: 'controlsHint' });
    this.root.add(hint);
  }

  private addActionBtn(
    x: number,
    y: number,
    radius: number,
    color: number,
    labelKey: Parameters<typeof t>[0],
    onPress: () => void,
  ): void {
    const circle = this.scene.add.circle(x, y, radius, color, 0.78).setInteractive({ useHandCursor: true });
    circle.setStrokeStyle(2, PALETTE.goldBright, 0.65);
    const label = this.scene.add.text(x, y, t(labelKey, store.state.lang), {
      fontSize: radius >= 44 ? '14px' : '11px',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    circle.on('pointerdown', (p: Phaser.Input.Pointer) => {
      p.event.stopPropagation();
      circle.setScale(0.92);
      onPress();
    });
    circle.on('pointerup', () => circle.setScale(1));
    circle.on('pointerout', () => circle.setScale(1));
    this.buttonLabels.push({ btn: label, key: labelKey });
    this.root.add([circle, label]);
  }

  private updateJoy(px: number, py: number): void {
    const dx = px - this.joyOrigin.x;
    const dy = py - this.joyOrigin.y;
    const maxR = 46;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const angle = Math.atan2(dy, dx);
    const nx = Math.cos(angle) * clamped;
    const ny = Math.sin(angle) * clamped;
    this.joyKnob.setPosition(this.joyOrigin.x + nx, this.joyOrigin.y + ny);
    this.joyVector.set(nx / maxR, ny / maxR);
  }

  private buildToast(): void {
    this.toastContainer = this.scene.add.container(GAME_WIDTH / 2, 166).setVisible(false);
    const bg = this.scene.add.rectangle(0, 0, 640, 48, PALETTE.inkDeep, 0.9);
    bg.setStrokeStyle(1.5, PALETTE.goldAntique, 0.85);
    this.toastText = this.scene.add.text(0, 0, '', {
      fontSize: '14px',
      color: HEX.paperWarm,
      align: 'center',
      wordWrap: { width: 610 },
    }).setOrigin(0.5);
    this.toastContainer.add([bg, this.toastText]);
    this.root.add(this.toastContainer);
  }

  showToast(msg: string, duration = 2.8): void {
    this.toastText.setText(msg);
    this.toastContainer.setVisible(true);
    this.toastTimer = duration;
  }

  setObjective(msg: string): void {
    this.objText.setText(msg);
  }

  setBadge(msg: string): void {
    this.badgeFixed = msg;
    this.badgeText.setText(msg);
  }

  setBoss(name: string, ratio: number, shieldRatio = 0): void {
    this.bossContainer.setVisible(true);
    this.bossNameText.setText(name);
    this.bossHpBar.width = Math.max(0, 480 * Phaser.Math.Clamp(ratio, 0, 1));
    if (shieldRatio > 0) {
      this.bossShieldBar.setVisible(true);
      this.bossShieldBar.width = Math.max(0, 480 * Phaser.Math.Clamp(shieldRatio, 0, 1));
    } else {
      this.bossShieldBar.setVisible(false);
    }
  }

  hideBoss(): void {
    this.bossContainer.setVisible(false);
  }

  refresh(realmOverride?: string): void {
    const s = store.state;
    const lang = s.lang;
    this.realmText.setText(realmOverride ?? realmDisplayName(s));
    this.hpBar.width = 200 * Phaser.Math.Clamp(s.hp / s.maxHp, 0, 1);
    this.qiBar.width = 200 * Phaser.Math.Clamp(s.qi / s.maxQi, 0, 1);

    const expRatio = Phaser.Math.Clamp(s.exposure / 100, 0, 1);
    this.expBar.width = 130 * expRatio;
    this.expBar.setFillStyle(s.exposure >= 65 ? PALETTE.crimsonBright : PALETTE.goldBright);

    this.invText.setText(
      `${t('hudHerbs', lang)}:${s.herbs} ${t('hudPills', lang)}:${s.pills} ${t('hudTali', lang)}:${s.talismans} ${t('hudStones', lang)}:${s.spiritStones}`,
    );

    if (s.poisonActive) {
      const m = Math.floor(s.poisonSeconds / 60);
      const sec = Math.floor(s.poisonSeconds % 60).toString().padStart(2, '0');
      this.poisonText.setVisible(true).setText(`${t('hudPoison', lang)}: ${m}:${sec}`);
    } else {
      this.poisonText.setVisible(false);
    }

    if (this.badgeKey && !this.badgeFixed) this.badgeText.setText(t(this.badgeKey, lang));
    this.langBtnText.setText(`[${t('btnLang', lang)}]`);
    this.muteBtnText.setText(`[${s.muted ? '🔇' : '🔊'}]`);
    for (const item of this.buttonLabels) {
      item.btn.setText(t(item.key, lang));
    }
  }

  update(dt: number): void {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toastContainer.setVisible(false);
    }
  }

  destroy(): void {
    this.root.destroy(true);
  }
}
