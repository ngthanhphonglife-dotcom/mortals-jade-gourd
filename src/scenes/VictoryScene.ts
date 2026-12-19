import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { store } from '../core/state';
import { sfx } from '../core/audio';

export class VictoryScene extends Phaser.Scene {
  constructor() {
    super('VictoryScene');
  }

  create(): void {
    sfx.victory();
    const lang = store.state.lang;
    const s = store.state;
    store.state.stage = 'victory';
    store.save();

    const g = this.add.graphics();
    g.fillGradientStyle(0x162422, 0x162422, 0x0a1211, 0x0a1211, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Golden sunrise halo
    g.fillStyle(PALETTE.sunset, 0.22);
    g.fillCircle(GAME_WIDTH / 2, 220, 220);
    g.fillStyle(PALETTE.goldBright, 0.14);
    g.fillCircle(GAME_WIDTH / 2, 220, 140);

    // Hero + Companion silhouette
    this.add.image(GAME_WIDTH / 2 - 48, 220, 'player').setScale(1.8);
    this.add.image(GAME_WIDTH / 2 + 52, 224, 'companion').setScale(1.65);

    this.add.text(GAME_WIDTH / 2, 108, t('victoryTitle', lang), {
      fontSize: '46px',
      color: HEX.goldBright,
      fontStyle: 'bold',
      shadow: { offsetX: 0, offsetY: 4, color: '#000', blur: 12, fill: true },
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 152, t('victorySub', lang), {
      fontSize: '18px',
      color: HEX.jade,
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 316, t('victoryQuote', lang), {
      fontSize: '18px',
      color: HEX.paperWarm,
      fontStyle: 'italic',
      align: 'center',
      wordWrap: { width: 820 },
    }).setOrigin(0.5);

    // Stats card
    const card = this.add.rectangle(GAME_WIDTH / 2, 444, 720, 166, PALETTE.inkDeep, 0.78);
    card.setStrokeStyle(1.5, PALETTE.goldAntique, 0.7);

    const mins = Math.floor(s.elapsedSeconds / 60);
    const secs = Math.floor(s.elapsedSeconds % 60).toString().padStart(2, '0');
    const items: [string, string][] = [
      [t('statTime', lang), `${mins}:${secs}`],
      [t('statDashes', lang), `${s.dashCount}`],
      [t('statHerbs', lang), `${s.herbsHarvested}`],
      [t('statPills', lang), `${s.pillsCrafted}`],
      [t('statExposure', lang), `${s.exposurePeak}%`],
      [t('statRetreats', lang), `${s.bossesDefeated}`],
    ];

    items.forEach(([label, val], idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = GAME_WIDTH / 2 - 220 + col * 220;
      const y = 408 + row * 72;
      this.add.text(x, y - 12, label, { fontSize: '13px', color: HEX.paperMuted }).setOrigin(0.5);
      this.add.text(x, y + 14, val, { fontSize: '26px', color: HEX.goldBright, fontStyle: 'bold' }).setOrigin(0.5);
    });

    // Buttons
    const replayBg = this.add.rectangle(GAME_WIDTH / 2 - 140, 594, 220, 52, PALETTE.jadeDeep, 0.95).setInteractive({ useHandCursor: true });
    replayBg.setStrokeStyle(2, PALETTE.goldBright, 0.8);
    this.add.text(GAME_WIDTH / 2 - 140, 594, t('btnReplay', lang), { fontSize: '18px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);
    replayBg.on('pointerdown', () => {
      sfx.click();
      store.resetForNewGame();
      this.scene.start('PrologueScene');
    });

    const titleBg = this.add.rectangle(GAME_WIDTH / 2 + 140, 594, 220, 52, PALETTE.inkDeep, 0.85).setInteractive({ useHandCursor: true });
    titleBg.setStrokeStyle(1.5, PALETTE.goldAntique, 0.7);
    this.add.text(GAME_WIDTH / 2 + 140, 594, t('btnTitle', lang), { fontSize: '17px', color: HEX.goldBright, fontStyle: 'bold' }).setOrigin(0.5);
    titleBg.on('pointerdown', () => {
      sfx.click();
      this.scene.start('TitleScene');
    });
  }
}
