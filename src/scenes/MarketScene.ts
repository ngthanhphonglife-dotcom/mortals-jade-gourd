import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, HEX, PALETTE } from '../core/constants';
import { t } from '../core/i18n';
import { realmDisplayName, store } from '../core/state';
import { sfx } from '../core/audio';
import { registerGameTextures } from '../game/textures';

/**
 * Chapter 2a (Ep 7–11): Van An City (Warm Jade poison cure + Karma choice with Mac Thanh Lien),
 * Tam Son Fairy Market (buy Pills, Talismans, Shield Charm with Spirit Stones),
 * and portal into Bamboo-Wind Valley -> Crimson-Wood Extraction Dungeon.
 */
export class MarketScene extends Phaser.Scene {
  private infoText!: Phaser.GameObjects.Text;
  private statusText!: Phaser.GameObjects.Text;

  constructor() {
    super('MarketScene');
  }

  create(): void {
    registerGameTextures(this);
    store.state.stage = 'market';
    store.unlockChapter(2);
    store.save();
    const vi = store.state.lang === 'vi';

    // Warm lantern marketplace backdrop
    const g = this.add.graphics();
    g.fillGradientStyle(0x1f1916, 0x172421, 0x2d241b, 0x0e1413, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Floating lantern glows
    [220, 480, 800, 1060].forEach((lx) => {
      g.fillStyle(0xe6843c, 0.22);
      g.fillCircle(lx, 120, 56);
      g.fillStyle(0xf7dc88, 0.8);
      g.fillRoundedRect(lx - 10, 104, 20, 28, 6);
    });

    this.add.text(GAME_WIDTH / 2, 48, t('marketBadge', store.state.lang), {
      fontSize: '14px',
      color: HEX.jade,
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 82, t('marketTitle', store.state.lang), {
      fontSize: '30px',
      color: HEX.goldBright,
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.infoText = this.add.text(GAME_WIDTH / 2, 122, '', {
      fontSize: '15px',
      color: HEX.paperWarm,
    }).setOrigin(0.5);

    // 3 cards across landscape 16:9
    this.buildCard(
      260, 352,
      vi ? 'Vạn An Thành\n(Nhân Quả Mạc Thanh Liên)' : 'Van An City\n(Thanh Lien Karma)',
      vi
        ? 'Đổi 1 Đan Dược lấy Ngọc Ấm Giải Độc (xóa vĩnh viễn độc), nhận +30 Linh Thạch & +10% HP.'
        : 'Trade 1 Pill for Warm Jade (permanent poison cure), +30 Spirit Stones & +10% Max HP.',
      store.state.karma.warmJadeCured
        ? (vi ? 'ĐÃ GIẢI ĐỘC ✓' : 'CURED ✓')
        : (vi ? 'ĐỔI NGỌC ẤM' : 'TRADE FOR JADE'),
      PALETTE.jadeDeep,
      () => {
        if (store.state.karma.warmJadeCured) return;
        store.state.karma.warmJadeCured = true;
        store.state.karma.helpedThanhLien = true;
        store.state.poisonActive = false;
        store.state.spiritStones += 30;
        store.state.maxHp = Math.round(store.state.maxHp * 1.1);
        store.state.hp = store.state.maxHp;
        sfx.alchemy();
        store.save();
        this.say(vi ? 'Đã nhận Ngọc Ấm Giải Độc! Mạc Thanh Liên trao lại tín vật.' : 'Warm Jade received! Karma bond formed.');
        this.scene.restart();
      },
    );

    this.buildCard(
      640, 352,
      vi ? 'Chợ Tiên Tam Sơn\n(Phường Thị Tu Sĩ)' : 'Tam Son Fairy Market\n(Cultivator Bazaar)',
      vi
        ? 'Mua vật tư chuẩn bị vào Rừng Cấm Huyết Mộc. Dùng Linh Thạch kiếm được để sắm Phù Bảo & Đan.'
        : 'Stock up before entering Crimson-Wood Reserve. Spend Spirit Stones on Charms & Pills.',
      vi ? 'MUA PHÙ BẢO (25 L.Thạch)' : 'BUY SHIELD CHARM (25)',
      0x7a5718,
      () => {
        if (store.state.spiritStones < 25) {
          this.say(vi ? 'Chưa đủ Linh Thạch (cần 25)!' : 'Need 25 Spirit Stones!');
          return;
        }
        store.state.spiritStones -= 25;
        store.state.artifacts.shieldCharm = true;
        store.state.maxHp += 20;
        store.state.hp = store.state.maxHp;
        store.state.talismans += 3;
        sfx.pickup();
        store.save();
        this.say(vi ? 'Đã sắm Phù Bảo (+20 Max HP, +3 Phù)!' : 'Shield Charm acquired (+20 Max HP, +3 Talismans)!');
        this.refresh();
      },
    );

    // Quick stock buttons inside market card
    this.makeMiniBtn(640, 492, vi ? '+2 Phù (10)' : '+2 Tali (10)', () => {
      if (store.state.spiritStones < 10) return;
      store.state.spiritStones -= 10;
      store.state.talismans += 2;
      sfx.pickup();
      store.save();
      this.refresh();
    });
    this.makeMiniBtn(640, 534, vi ? '+1 Đan (15)' : '+1 Pill (15)', () => {
      if (store.state.spiritStones < 15) return;
      store.state.spiritStones -= 15;
      store.state.pills += 1;
      sfx.alchemy();
      store.save();
      this.refresh();
    });

    this.buildCard(
      1020, 352,
      vi ? 'Trúc Phong Cốc\n(Rừng Cấm Huyết Mộc)' : 'Bamboo-Wind Valley\n(Crimson-Wood Reserve)',
      vi
        ? 'Gia nhập tông môn & tiến vào phó bản Extraction! Gom 3 Chủ Dược Trúc Cơ rồi Chạy Bo về cổng.'
        : 'Join the sect & enter the Extraction Dungeon! Gather 3 Foundation Cores and extract alive.',
      vi ? 'VÀO RỪNG CẤM »' : 'ENTER DUNGEON »',
      PALETTE.crimson,
      () => {
        sfx.bossRoar();
        store.state.stage = 'extraction';
        store.save();
        this.scene.start('ExtractionScene');
      },
    );

    this.statusText = this.add.text(GAME_WIDTH / 2, 608, '', {
      fontSize: '15px',
      color: HEX.jade,
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const mapBtn = this.add.text(72, 666, vi ? '[ BẢN ĐỒ 10 CHƯƠNG ]' : '[ WORLD MAP ]', {
      fontSize: '14px',
      color: HEX.goldBright,
    }).setInteractive({ useHandCursor: true });
    mapBtn.on('pointerdown', () => {
      sfx.click();
      this.scene.start('WorldMapScene');
    });

    this.refresh();
  }

  private buildCard(
    x: number,
    y: number,
    title: string,
    body: string,
    btnLabel: string,
    btnColor: number,
    onClick: () => void,
  ): void {
    const bg = this.add.rectangle(x, y, 326, 268, 0x101c1a, 0.9);
    bg.setStrokeStyle(1.8, PALETTE.goldAntique, 0.72);
    this.add.text(x, y - 92, title, {
      fontSize: '18px',
      color: HEX.goldBright,
      fontStyle: 'bold',
      align: 'center',
    }).setOrigin(0.5);
    this.add.text(x, y - 10, body, {
      fontSize: '13px',
      color: HEX.paperWarm,
      align: 'center',
      wordWrap: { width: 280 },
    }).setOrigin(0.5);

    const btn = this.add.rectangle(x, y + 86, 250, 44, btnColor, 0.95).setInteractive({ useHandCursor: true });
    btn.setStrokeStyle(1.5, PALETTE.goldBright, 0.8);
    this.add.text(x, y + 86, btnLabel, {
      fontSize: '14px',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    btn.on('pointerdown', onClick);
  }

  private makeMiniBtn(x: number, y: number, label: string, onClick: () => void): void {
    const txt = this.add.text(x, y, label, {
      fontSize: '13px',
      color: '#fff',
      backgroundColor: '#263834',
      padding: { x: 14, y: 6 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    txt.on('pointerdown', onClick);
  }

  private say(msg: string): void {
    this.statusText.setText(msg);
  }

  private refresh(): void {
    const s = store.state;
    this.infoText.setText(
      `${realmDisplayName(s)}  ·  ${t('hudStones', s.lang)}: ${s.spiritStones}  ·  ${t('hudPills', s.lang)}: ${s.pills}  ·  ${t('hudTali', s.lang)}: ${s.talismans}  ·  ${t('hudHerbs', s.lang)}: ${s.herbs}`,
    );
  }
}
