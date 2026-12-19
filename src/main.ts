import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from './core/constants';
import { TitleScene } from './scenes/TitleScene';
import { WorldMapScene } from './scenes/WorldMapScene';
import { PrologueScene } from './scenes/PrologueScene';
import { ValleyScene } from './scenes/ValleyScene';
import { MacSauScene } from './scenes/MacSauScene';
import { PeakScene } from './scenes/PeakScene';
import { MarketScene } from './scenes/MarketScene';
import { ExtractionScene } from './scenes/ExtractionScene';
import { SiegeScene } from './scenes/SiegeScene';
import { ChapterScene } from './scenes/ChapterScene';
import { VictoryScene } from './scenes/VictoryScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-root',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#09100f',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false,
    },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  input: {
    activePointers: 3,
  },
  scene: [
    TitleScene,
    WorldMapScene,
    PrologueScene,
    ValleyScene,
    MacSauScene,
    PeakScene,
    MarketScene,
    ExtractionScene,
    SiegeScene,
    ChapterScene,
    VictoryScene,
  ],
};

new Phaser.Game(config);
