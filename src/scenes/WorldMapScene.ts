import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { CHAPTERS, chapterToSceneKey, realmDisplayName, store } from '../core/state';
import { sfx } from '../core/audio';
import { registerGameTextures } from '../game/textures';

export class WorldMapScene extends Phaser.Scene {
  constructor() {
    super('WorldMapScene');
  }

  create(): void {
    registerGameTextures(this);
    const s = store.state;
    const vi = s.lang === 'vi';

    const g = this.add.graphics();
    g.fillGradientStyle(0x0c1917, 0x0c1917, 0x1a302b, 0x091110, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Subtle ink-wave connecting path lines
    g.lineStyle(2, PALETTE.goldAntique, 0.25);
    g.strokeRoundedRect(50, 108, GAME_WIDTH - 100, 488, 16);

    // Header
    this.add.text(GAME_WIDTH / 2, 42, t('mapTitle', s.lang), {
      fontSize: '30px',
      color: HEX.goldBright,
      fontStyle: 'bold',
    }).setOrigin(0.5);
    this.add.text(GAME_WIDTH / 2, 76, t('mapSub', s.lang), {
      fontSize: '14px',
      color: HEX.paperMuted,
    }).setOrigin(0.5);

    // Back / Title button
    const back = this.add.text(64, 42, t('btnBack', s.lang), {
      fontSize: '15px',
      color: HEX.jade,
      fontStyle: 'bold',
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });
    back.on('pointerdown', () => {
      sfx.click();
      this.scene.start('TitleScene');
    });

    // Realm + currency badge top-right
    this.add.text(
      GAME_WIDTH - 64,
      42,
      `${realmDisplayName(s)} · ${t('hudStones', s.lang)}: ${s.spiritStones}`,
      { fontSize: '14px', color: HEX.goldBright },
    ).setOrigin(1, 0.5);

    // 5×2 landscape chapter grid covering ALL 205 episodes
    CHAPTERS.forEach((ch, idx) => {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      const x = 180 + col * 230;
      const y = 230 + row * 230;
      const unlocked = ch.num <= s.highestChapter;
      const isCurrent = ch.scene === s.stage;

      const card = this.add.rectangle(x, y, 212, 196, unlocked ? 0x152925 : 0x121918, 0.92);
      card.setStrokeStyle(isCurrent ? 3 : 1.5, isCurrent ? PALETTE.jadeGlow : unlocked ? PALETTE.goldAntique : 0x3b4542, 0.85);
      card.setInteractive({ useHandCursor: true });

      this.add.text(x, y - 72, `CH ${ch.num} · ${ch.eps}`, {
        fontSize: '12px',
        color: unlocked ? HEX.jade : HEX.paperMuted,
        fontStyle: 'bold',
      }).setOrigin(0.5);

      this.add.text(x, y - 34, vi ? ch.titleVi : ch.titleEn, {
        fontSize: '16px',
        color: HEX.paperWarm,
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: 192 },
      }).setOrigin(0.5);

      this.add.text(x, y + 18, vi ? ch.subVi : ch.subEn, {
        fontSize: '12px',
        color: HEX.paperMuted,
        align: 'center',
        wordWrap: { width: 186 },
      }).setOrigin(0.5);

      const badge = this.add.text(
        x,
        y + 72,
        unlocked ? `[ ${t('mapEnter', s.lang)} ]` : vi ? '[ KHÁM PHÁ ]' : '[ JUMP IN ]',
        {
          fontSize: '12px',
          color: unlocked ? HEX.goldBright : '#96a6a0',
          fontStyle: 'bold',
        },
      ).setOrigin(0.5);

      card.on('pointerover', () => card.setFillStyle(0x1f3d36, 1));
      card.on('pointerout', () => card.setFillStyle(unlocked ? 0x152925 : 0x121918, 0.92));
      card.on('pointerdown', () => {
        sfx.unlock();
        sfx.startBgm();
        sfx.click();
        // Prepare appropriate realm/artifacts when jumping straight into higher chapters
        this.prepareForChapter(ch.num);
        store.state.stage = ch.scene;
        store.save();
        if (chapterToSceneKey(ch.scene) === 'ChapterScene') {
          this.scene.start('ChapterScene', { stage: ch.scene });
        } else {
          this.scene.start(chapterToSceneKey(ch.scene));
        }
      });
      void badge;
    });

    // Unlocked Artifacts tray at bottom
    const tray = this.add.rectangle(GAME_WIDTH / 2, 650, GAME_WIDTH - 100, 62, PALETTE.inkDeep, 0.85);
    tray.setStrokeStyle(1.5, PALETTE.goldAntique, 0.55);
    const artList: [boolean, string][] = [
      [s.artifacts.gourd, vi ? 'Bầu Ngọc' : 'Jade Gourd'],
      [s.artifacts.ironEcho, vi ? 'Hắc Thiết' : 'Iron Echo'],
      [s.artifacts.shieldCharm, vi ? 'Phù Bảo' : 'Shield Charm'],
      [s.artifacts.swordArray, vi ? 'Thanh Trúc Kiếm' : 'Sword Array'],
      [s.artifacts.swarm, vi ? 'Đàn Kim Trùng' : 'Beetle Swarm'],
      [s.artifacts.voidCauldron, vi ? 'Đỉnh Huyền Hư' : 'Void Cauldron'],
      [s.artifacts.thunderWings, vi ? 'Cánh Lôi Phong' : 'Thunder Wings'],
      [s.artifacts.moonFox, vi ? 'Ngân Hồ' : 'Moon-Fox'],
      [s.artifacts.divineBolt, vi ? 'Thần Lôi' : 'Golden Bolt'],
    ];
    const active = artList.filter(([on]) => on).map(([, name]) => `✦ ${name}`).join('   ');
    this.add.text(GAME_WIDTH / 2, 650, `${t('mapArtifacts', s.lang)}:  ${active || '—'}`, {
      fontSize: '13px',
      color: HEX.goldBright,
    }).setOrigin(0.5);
  }

  private prepareForChapter(num: number): void {
    const s = store.state;
    store.unlockChapter(num);
    if (num >= 2) {
      s.poisonActive = false;
      s.companionUnlocked = true;
      s.artifacts.ironEcho = true;
    }
    if (num >= 3) {
      store.ascendToTier('foundation');
      s.artifacts.shieldCharm = true;
    }
    if (num >= 7) {
      store.ascendToTier('core');
      s.artifacts.swordArray = true;
      s.artifacts.swarm = true;
      s.artifacts.voidCauldron = true;
    }
    if (num >= 8) {
      s.artifacts.thunderWings = true;
    }
    if (num >= 9) {
      store.ascendToTier('nascent');
      s.artifacts.moonFox = true;
      s.artifacts.divineBolt = true;
    }
    s.hp = s.maxHp;
    s.qi = s.maxQi;
    s.talismans = Math.max(s.talismans, 5);
    s.pills = Math.max(s.pills, 2);
  }
}
