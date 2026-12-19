import { Lang } from './i18n';

export type StoryStage =
  | 'title'
  | 'prologue'
  | 'valley'
  | 'boss_macsau'
  | 'peak_kimquang'
  | 'victory';

export interface SaveState {
  version: number;
  lang: Lang;
  muted: boolean;
  stage: StoryStage;
  realmLevel: number; // 0 mortal, 1..6 spring art, 7 foundation hint
  hp: number;
  maxHp: number;
  qi: number;
  maxQi: number;
  exposure: number; // 0..100
  exposurePeak: number;
  poisonActive: boolean;
  poisonSeconds: number;
  herbs: number;
  dewCharges: number;
  pills: number;
  talismans: number;
  companionUnlocked: boolean;
  talkedMacSau: boolean;
  // Stats
  herbsHarvested: number;
  pillsCrafted: number;
  dashCount: number;
  retreatCount: number;
  elapsedSeconds: number;
}

const STORAGE_KEY = 'mortals_jade_gourd_save_v1';

export function createInitialState(lang: Lang = 'en'): SaveState {
  return {
    version: 1,
    lang,
    muted: false,
    stage: 'valley',
    realmLevel: 1,
    hp: 100,
    maxHp: 100,
    qi: 100,
    maxQi: 100,
    exposure: 8,
    exposurePeak: 8,
    poisonActive: false,
    poisonSeconds: 180,
    herbs: 0,
    dewCharges: 3,
    pills: 1,
    talismans: 4,
    companionUnlocked: false,
    talkedMacSau: false,
    herbsHarvested: 0,
    pillsCrafted: 0,
    dashCount: 0,
    retreatCount: 0,
    elapsedSeconds: 0,
  };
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
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<SaveState>;
      if (parsed && parsed.version === 1) {
        this.state = { ...createInitialState(parsed.lang ?? 'en'), ...parsed };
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
      // ignore storage quota failures
    }
  }

  resetForNewGame(): void {
    const lang = this.state.lang;
    const muted = this.state.muted;
    this.state = createInitialState(lang);
    this.state.muted = muted;
    this.save();
  }

  addExposure(amount: number): void {
    this.state.exposure = Math.max(0, Math.min(100, this.state.exposure + amount));
    if (this.state.exposure > this.state.exposurePeak) {
      this.state.exposurePeak = Math.round(this.state.exposure);
    }
  }
}

export const store = new GameStore();
