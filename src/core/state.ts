import { Lang } from './i18n';

export type StoryStage =
  | 'title'
  | 'worldmap'
  | 'prologue'
  | 'valley'
  | 'boss_macsau'
  | 'peak_kimquang'
  | 'market'
  | 'extraction'
  | 'siege'
  | 'ch3_war'
  | 'ch4_farewell'
  | 'ch5_core'
  | 'ch7_sanctum'
  | 'ch8_outersea'
  | 'ch9_heartdemon'
  | 'ch10_crimsonnet'
  | 'victory';

export type RealmTier = 'mortal' | 'qi' | 'foundation' | 'core' | 'nascent';

export interface ArtifactFlags {
  gourd: boolean;        // Luyện Khí: Dew-Jade Gourd
  ironEcho: boolean;     // Luyện Khí: Iron Echo puppet
  shieldCharm: boolean;  // Trúc Cơ: Defensive Treasure Charm
  swordArray: boolean;   // Kết Đan: Jade Bamboo Sword Array
  swarm: boolean;        // Kết Đan: Gold-Shell Beetle Swarm
  voidCauldron: boolean; // Kết Đan: Void-Apex Cauldron
  thunderWings: boolean; // Nguyên Anh: Thunder-Wind Wings (super dash)
  moonFox: boolean;      // Nguyên Anh: Silver Moon-Fox spirit
  divineBolt: boolean;   // Nguyên Anh: Evil-Ward Golden Lightning
}

export interface KarmaFlags {
  warmJadeCured: boolean;   // Ch.1b: cured permanent poison at Van An City
  helpedThanhLien: boolean; // Ep 7 analog
  helpedThuyNhi: boolean;   // Ep 205 analog
  alliedSeaMaiden: boolean; // Ep 125–152 analog
}

export interface SaveState {
  version: number;
  lang: Lang;
  muted: boolean;
  stage: StoryStage;
  highestChapter: number; // 1..10 unlocked
  realmTier: RealmTier;
  realmLevel: number;     // 1..12 sub-levels
  hp: number;
  maxHp: number;
  qi: number;
  maxQi: number;
  atkBonus: number;
  exposure: number;       // 0..100 ("Lộ Bài")
  exposurePeak: number;
  poisonActive: boolean;
  poisonSeconds: number;
  spiritStones: number;
  herbs: number;
  dewCharges: number;
  pills: number;
  talismans: number;
  foundationCores: number; // loot from Crimson-Wood Extraction
  mapFragments: number;    // Sanctum map pieces
  companionUnlocked: boolean;
  talkedMacSau: boolean;
  artifacts: ArtifactFlags;
  karma: KarmaFlags;
  // Stats
  herbsHarvested: number;
  pillsCrafted: number;
  dashCount: number;
  retreatCount: number;
  bossesDefeated: number;
  elapsedSeconds: number;
}

const STORAGE_KEY = 'mortals_jade_gourd_save_v2';

export function createInitialState(lang: Lang = 'en'): SaveState {
  return {
    version: 2,
    lang,
    muted: false,
    stage: 'valley',
    highestChapter: 1,
    realmTier: 'qi',
    realmLevel: 1,
    hp: 110,
    maxHp: 110,
    qi: 100,
    maxQi: 100,
    atkBonus: 0,
    exposure: 8,
    exposurePeak: 8,
    poisonActive: false,
    poisonSeconds: 180,
    spiritStones: 40,
    herbs: 0,
    dewCharges: 4,
    pills: 1,
    talismans: 4,
    foundationCores: 0,
    mapFragments: 0,
    companionUnlocked: false,
    talkedMacSau: false,
    artifacts: {
      gourd: true,
      ironEcho: false,
      shieldCharm: false,
      swordArray: false,
      swarm: false,
      voidCauldron: false,
      thunderWings: false,
      moonFox: false,
      divineBolt: false,
    },
    karma: {
      warmJadeCured: false,
      helpedThanhLien: false,
      helpedThuyNhi: false,
      alliedSeaMaiden: false,
    },
    herbsHarvested: 0,
    pillsCrafted: 0,
    dashCount: 0,
    retreatCount: 0,
    bossesDefeated: 0,
    elapsedSeconds: 0,
  };
}

export interface ChapterDef {
  num: number;
  eps: string;
  scene: StoryStage;
  titleEn: string;
  titleVi: string;
  subEn: string;
  subVi: string;
  targetRealm: RealmTier;
}

export const CHAPTERS: ChapterDef[] = [
  {
    num: 1, eps: 'Ep 1–6', scene: 'valley',
    titleEn: 'Seven-Peak Origin', titleVi: 'Thất Sơn Khởi Nguồn',
    subEn: 'Medicine Valley · Gourd · Mac Sau · Sunset Peak',
    subVi: 'Nam Dược Cốc · Bầu Ngọc · Mạc Sầu · Đỉnh Lạc Nhật',
    targetRealm: 'qi',
  },
  {
    num: 2, eps: 'Ep 7–17', scene: 'market',
    titleEn: 'Market & Blood-Wood', titleVi: 'Chợ Tiên & Rừng Cấm',
    subEn: 'Van An City · Warm Jade · Market · Extraction Dungeon',
    subVi: 'Vạn An Thành · Ngọc Ấm · Chợ Tiên · Rừng Cấm Huyết Mộc',
    targetRealm: 'qi',
  },
  {
    num: 3, eps: 'Ep 18–21', scene: 'siege',
    titleEn: 'Betrayal at Yan Fortress', titleVi: 'Yến Thành Phá Vây',
    subEn: 'Siege Escape · Shatter Array Pillars & Run',
    subVi: 'Thoát Vây Sinh Tồn · Phá Trụ Trận & Chạy Bo',
    targetRealm: 'foundation',
  },
  {
    num: 4, eps: 'Ep 22–46', scene: 'ch3_war',
    titleEn: 'Righteous vs Demonic War', titleVi: 'Ma Đạo Tranh Phong',
    subEn: 'Blood-Spider Cavern · Treacherous Allies',
    subVi: 'Hang Huyết Tri Chu · Đồng Đội Khó Lường',
    targetRealm: 'foundation',
  },
  {
    num: 5, eps: 'Ep 47–60', scene: 'ch4_farewell',
    titleEn: 'Farewell to Homeland', titleVi: 'Tái Biệt Cố Địa',
    subEn: 'Hold the Sea-Gate Portal & Secure Provisions',
    subVi: 'Giữ Truyền Tống Trận & Thu Thập Vật Tư',
    targetRealm: 'foundation',
  },
  {
    num: 6, eps: 'Ep 61–76', scene: 'ch5_core',
    titleEn: 'Star Sea & Golden Core', titleVi: 'Tinh Hải & Kết Đan',
    subEn: 'Golden Core Tribulation · Survive & Ascend',
    subVi: 'Lôi Kiếp Kết Đan · Sinh Tồn & Đột Phá',
    targetRealm: 'core',
  },
  {
    num: 7, eps: 'Ep 77–124', scene: 'ch7_sanctum',
    titleEn: 'Void-Apex Sanctum', titleVi: 'Cổ Điện Vạn Hư',
    subEn: 'Faction Infighting · Sword Array · Swarm · Sea-Beast',
    subVi: 'Lợi Dụng Boss Đánh Boss · Kiếm Trận · Đàn Trùng',
    targetRealm: 'core',
  },
  {
    num: 8, eps: 'Ep 125–152', scene: 'ch8_outersea',
    titleEn: 'Outer Sea Storm', titleVi: 'Ngoại Hải Phong Vân',
    subEn: 'Wind-Demon Chase · Forge Thunder-Wind Wings',
    subVi: 'Bị Phong Yêu Truy Sát · Luyện Cánh Lôi Phong',
    targetRealm: 'core',
  },
  {
    num: 9, eps: 'Ep 153–176', scene: 'ch9_heartdemon',
    titleEn: 'Return & Nascent Soul', titleVi: 'Trùng Phản & Kết Anh',
    subEn: 'Mirror Heart-Demon Duel · Silver Moon-Fox Awakens',
    subVi: 'Đấu Tâm Ma Bản Thân · Ngân Hồ Nhận Chủ',
    targetRealm: 'nascent',
  },
  {
    num: 10, eps: 'Ep 177–205', scene: 'ch10_crimsonnet',
    titleEn: 'Crimson-Net Arena 10v10', titleVi: 'Huyết Võng Trận 10v10',
    subEn: 'Border War · Break the Blood Net & Slay Corpse Lord',
    subVi: 'Đại Chiến Biên Ải · Phá Huyết Võng Trảm Thi Vương',
    targetRealm: 'nascent',
  },
];

export function chapterToSceneKey(stage: StoryStage): string {
  const map: Record<StoryStage, string> = {
    title: 'TitleScene',
    worldmap: 'WorldMapScene',
    prologue: 'PrologueScene',
    valley: 'ValleyScene',
    boss_macsau: 'MacSauScene',
    peak_kimquang: 'PeakScene',
    market: 'MarketScene',
    extraction: 'ExtractionScene',
    siege: 'SiegeScene',
    ch3_war: 'ChapterScene',
    ch4_farewell: 'ChapterScene',
    ch5_core: 'ChapterScene',
    ch7_sanctum: 'ChapterScene',
    ch8_outersea: 'ChapterScene',
    ch9_heartdemon: 'ChapterScene',
    ch10_crimsonnet: 'ChapterScene',
    victory: 'VictoryScene',
  };
  return map[stage] ?? 'ValleyScene';
}

export function realmDisplayName(state: SaveState): string {
  const vi = state.lang === 'vi';
  switch (state.realmTier) {
    case 'mortal':
      return vi ? 'Phàm Nhân' : 'Mortal';
    case 'qi':
      return vi ? `Luyện Khí Tầng ${state.realmLevel}` : `Qi Cond. Lv.${state.realmLevel}`;
    case 'foundation':
      return vi ? `Trúc Cơ Tầng ${state.realmLevel}` : `Foundation Lv.${state.realmLevel}`;
    case 'core':
      return vi ? `Kết Đan Tầng ${state.realmLevel}` : `Golden Core Lv.${state.realmLevel}`;
    case 'nascent':
      return vi ? `Nguyên Anh Tầng ${state.realmLevel}` : `Nascent Soul Lv.${state.realmLevel}`;
  }
}

class GameStore {
  state: SaveState;
  hasSave = false;

  constructor() {
    this.state = createInitialState('en');
    this.load();
  }

  load(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('mortals_jade_gourd_save_v1');
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<SaveState>;
      if (parsed && (parsed.version === 1 || parsed.version === 2)) {
        const base = createInitialState(parsed.lang ?? 'en');
        this.state = {
          ...base,
          ...parsed,
          version: 2,
          artifacts: { ...base.artifacts, ...(parsed.artifacts ?? {}) },
          karma: { ...base.karma, ...(parsed.karma ?? {}) },
        };
        this.hasSave = true;
      }
    } catch {
      this.hasSave = false;
    }
  }

  save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      this.hasSave = true;
    } catch {
      // ignore storage quota errors
    }
  }

  resetForNewGame(): void {
    const lang = this.state.lang;
    const muted = this.state.muted;
    this.state = createInitialState(lang);
    this.state.muted = muted;
    this.save();
  }

  unlockChapter(num: number): void {
    if (num > this.state.highestChapter) {
      this.state.highestChapter = Math.min(10, num);
    }
  }

  ascendToTier(tier: RealmTier): void {
    const order: RealmTier[] = ['mortal', 'qi', 'foundation', 'core', 'nascent'];
    if (order.indexOf(tier) > order.indexOf(this.state.realmTier)) {
      this.state.realmTier = tier;
      this.state.realmLevel = 1;
      this.state.maxHp += tier === 'foundation' ? 40 : tier === 'core' ? 60 : 80;
      this.state.maxQi += 25;
      this.state.atkBonus += tier === 'foundation' ? 6 : tier === 'core' ? 10 : 14;
      this.state.hp = this.state.maxHp;
      this.state.qi = this.state.maxQi;
    }
  }

  addExposure(amount: number): void {
    this.state.exposure = Math.max(0, Math.min(100, this.state.exposure + amount));
    if (this.state.exposure > this.state.exposurePeak) {
      this.state.exposurePeak = Math.round(this.state.exposure);
    }
  }
}

export const store = new GameStore();
