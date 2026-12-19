import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { chapterToSceneKey, store } from '../core/state';
import { sfx } from '../core/audio';
import { registerGameTextures } from '../game/textures';

export class TitleScene extends Phaser.Scene {
  private titleText!: Phaser.GameObjects.Text;
  private subText!: Phaser.GameObjects.Text;
  private playText!: Phaser.GameObjects.Text;
  private contText?: Phaser.GameObjects.Text;
  private langText!: Phaser.GameObjects.Text;
  private audioText!: Phaser.GameObjects.Text;
  private mapText!: Phaser.GameObjects.Text;
  private hintText!: Phaser.GameObjects.Text;

  constructor() {
    super('TitleScene');
  }

  create(): void {
    registerGameTextures(this);

    // Ink-wash misty mountain panorama (16:9 landscape)
    const g = this.add.graphics();
    g.fillGradientStyle(0x0b1615, 0x0b1615, 0x203a35, 0x162926, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Pale moon / lantern glow
    g.fillStyle(0xf4eedc, 0.14);
    g.fillCircle(960, 175, 118);
    g.fillStyle(0xf4eedc, 0.88);
    g.fillCircle(960, 175, 58);

    // Distant layered peaks
    this.drawPeak(g, 0, 480, 290, 240, 620, 480, 0x192d2a, 0.9);
    this.drawPeak(g, 380, 500, 690, 210, 1080, 500, 0x142523, 0.95);
    this.drawPeak(g, 820, 520, 1120, 260, 1340, 520, 0x101d1b, 1);

    // Foreground misty hill
    g.fillStyle(0x0d1716, 1);
    g.fillEllipse(260, 660, 880, 240);
    g.fillEllipse(980, 690, 920, 260);

    // Drifting golden mist particles
    for (let i = 0; i < 24; i++) {
      const m = this.add.circle(
        Phaser.Math.Between(40, GAME_WIDTH - 40),
        Phaser.Math.Between(80, GAME_HEIGHT - 80),
        Phaser.Math.Between(2, 5),
        i % 3 === 0 ? PALETTE.jadeGlow : PALETTE.goldBright,
        Phaser.Math.FloatBetween(0.2, 0.55),
      );
      this.tweens.add({
        targets: m,
        y: m.y - Phaser.Math.Between(25, 60),
        x: m.x + Phaser.Math.Between(-20, 25),
        alpha: 0.08,
        duration: Phaser.Math.Between(3500, 7500),
        yoyo: true,
        repeat: -1,
      });
    }

    // Hero silhouette standing over the clouds
    const hero = this.add.image(960, 430, 'player').setScale(2.7);
    this.tweens.add({
      targets: hero,
      y: 418,
      duration: 2400,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Subtle floating jade aura behind hero
    const aura = this.add.circle(960, 438, 86, PALETTE.jadeGlow, 0.12);
    this.tweens.add({ targets: aura, scale: 1.22, alpha: 0.04, duration: 2200, yoyo: true, repeat: -1 });

    // Bamboo silhouettes left
    this.add.image(90, 560, 'bamboo').setScale(2.6).setAlpha(0.75);
    this.add.image(190, 600, 'bamboo').setScale(1.9).setAlpha(0.55);

    const lang = store.state.lang;

    // Left-aligned typography for balanced 16:9 composition
    const emblem = this.add.text(120, 148, '◆', { fontSize: '26px', color: HEX.jade });
    this.tweens.add({ targets: emblem, alpha: 0.4, duration: 1500, yoyo: true, repeat: -1 });

    this.titleText = this.add.text(120, 186, t('titleMain', lang), {
      fontSize: '58px',
      color: HEX.paperWarm,
      fontStyle: 'bold',
      shadow: { offsetX: 0, offsetY: 6, color: '#000000', blur: 18, fill: true },
    });

    this.subText = this.add.text(124, 262, t('titleSub', lang), {
      fontSize: '18px',
      color: HEX.goldBright,
    });

    // Play button
    const playBg = this.add.rectangle(262, 372, 280, 60, PALETTE.jadeDeep, 0.92).setInteractive({ useHandCursor: true });
    playBg.setStrokeStyle(2, PALETTE.goldBright, 0.85);
    this.playText = this.add.text(262, 372, t('btnPlay', lang), {
      fontSize: '20px',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    playBg.on('pointerover', () => playBg.setFillStyle(0x28876d, 1));
    playBg.on('pointerout', () => playBg.setFillStyle(PALETTE.jadeDeep, 0.92));
    playBg.on('pointerdown', () => {
      sfx.unlock();
      sfx.startBgm();
      sfx.click();
      store.resetForNewGame();
      store.state.stage = 'prologue';
      store.save();
      this.scene.start('PrologueScene');
    });

    // Continue button (if save exists)
    let nextY = 446;
    if (store.hasSave && store.state.stage !== 'title' && store.state.stage !== 'victory') {
      const contBg = this.add.rectangle(262, nextY, 280, 48, PALETTE.inkDeep, 0.78).setInteractive({ useHandCursor: true });
      contBg.setStrokeStyle(1.5, PALETTE.goldAntique, 0.7);
      this.contText = this.add.text(262, nextY, t('btnContinue', lang), {
        fontSize: '16px',
        color: HEX.goldBright,
        fontStyle: 'bold',
      }).setOrigin(0.5);
      contBg.on('pointerdown', () => {
        sfx.unlock();
        sfx.startBgm();
        sfx.click();
        const key = chapterToSceneKey(store.state.stage);
        this.scene.start(key, { stage: store.state.stage });
      });
      nextY += 58;
    }

    // World Map (Ch 1–10 / Ep 1–205) button
    const mapBg = this.add.rectangle(262, nextY, 280, 48, 0x162f2b, 0.88).setInteractive({ useHandCursor: true });
    mapBg.setStrokeStyle(1.5, PALETTE.jadeGlow, 0.75);
    this.mapText = this.add.text(262, nextY, t('btnMap', lang), {
      fontSize: '15px',
      color: HEX.jade,
      fontStyle: 'bold',
    }).setOrigin(0.5);
    mapBg.on('pointerdown', () => {
      sfx.unlock();
      sfx.startBgm();
      sfx.click();
      this.scene.start('WorldMapScene');
    });

    // Bottom utility bar
    this.langText = this.add.text(124, nextY + 46, `[ ${t('btnLang', lang)} ]`, {
      fontSize: '15px',
      color: HEX.goldBright,
    }).setInteractive({ useHandCursor: true });
    this.langText.on('pointerdown', () => {
      sfx.unlock();
      sfx.click();
      store.state.lang = store.state.lang === 'en' ? 'vi' : 'en';
      store.save();
      this.refreshText();
    });

    this.audioText = this.add.text(248, nextY + 46, `[ ${t(store.state.muted ? 'btnSoundOff' : 'btnSoundOn', lang)} ]`, {
      fontSize: '15px',
      color: HEX.paperMuted,
    }).setInteractive({ useHandCursor: true });
    this.audioText.on('pointerdown', () => {
      store.state.muted = !store.state.muted;
      if (!store.state.muted) {
        sfx.unlock();
        sfx.startBgm();
        sfx.click();
      }
      store.save();
      this.refreshText();
    });

    this.hintText = this.add.text(124, 668, t('controlsHint', lang), {
      fontSize: '12px',
      color: HEX.paperMuted,
    }).setAlpha(0.72);
  }

  private drawPeak(
    g: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    x3: number,
    y3: number,
    color: number,
    alpha: number,
  ): void {
    g.fillStyle(color, alpha);
    g.fillTriangle(x1, y1, x2, y2, x3, y3);
    g.fillRect(x1, Math.max(y1, y3) - 2, x3 - x1, GAME_HEIGHT);
  }

  private refreshText(): void {
    const lang = store.state.lang;
    this.titleText.setText(t('titleMain', lang));
    this.subText.setText(t('titleSub', lang));
    this.playText.setText(t('btnPlay', lang));
    this.contText?.setText(t('btnContinue', lang));
    this.mapText.setText(t('btnMap', lang));
    this.langText.setText(`[ ${t('btnLang', lang)} ]`);
    this.audioText.setText(`[ ${t(store.state.muted ? 'btnSoundOff' : 'btnSoundOn', lang)} ]`);
    this.hintText.setText(t('controlsHint', lang));
  }
}
