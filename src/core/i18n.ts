export type Lang = 'en' | 'vi';

const DICT = {
  titleMain: {
    en: "Mortal's Jade Gourd",
    vi: 'Phàm Nhân Ngọc Hồ',
  },
  titleSub: {
    en: 'v0.1 Vertical Slice · Seven-Peak Origin (Ep 1–6)',
    vi: 'v0.1 Bản Chơi Thử · Thất Sơn Khởi Nguồn (Tập 1–6)',
  },
  btnPlay: { en: 'NEW JOURNEY', vi: 'KHỞI HÀNH' },
  btnContinue: { en: 'CONTINUE', vi: 'TIẾP TỤC' },
  btnLang: { en: 'VI / EN', vi: 'EN / VI' },
  btnSoundOn: { en: 'AUDIO: ON', vi: 'ÂM: BẬT' },
  btnSoundOff: { en: 'AUDIO: OFF', vi: 'ÂM: TẮT' },
  btnSkip: { en: 'SKIP »', vi: 'BỎ QUA »' },
  btnNext: { en: 'CONTINUE »', vi: 'TIẾP »' },
  controlsHint: {
    en: 'WASD Move · J Strike · K Skill · L Talisman · Space Dash · 1 Pill · 2 Gourd · E Interact',
    vi: 'WASD Di chuyển · J Đánh · K Chiêu · L Phù · Space Chạy Bo · 1 Đan · 2 Bầu Ngọc · E Tương tác',
  },
  touchDash: { en: 'DASH', vi: 'CHẠY' },
  touchAtk: { en: 'STRIKE', vi: 'ĐÁNH' },
  touchSkill: { en: 'SKILL', vi: 'CHIÊU' },
  touchTali: { en: 'TALI', vi: 'PHÙ' },
  touchPill: { en: 'PILL', vi: 'ĐAN' },
  touchGourd: { en: 'GOURD', vi: 'NGỌC' },
  touchUse: { en: 'USE', vi: 'DÙNG' },

  // Realms
  realmMortal: { en: 'Mortal', vi: 'Phàm Nhân' },
  realmQi: { en: 'Spring Art Lv.', vi: 'Trường Xuân Tầng ' },
  realmCore: { en: 'Core Vision (Flashback)', vi: 'Kết Đan (Ảo Ảnh)' },

  // HUD
  hudHp: { en: 'HP', vi: 'SINH' },
  hudQi: { en: 'QI', vi: 'LINH' },
  hudExposure: { en: 'EXPOSURE', vi: 'LỘ BÀI' },
  hudPoison: { en: 'POISON', vi: 'ĐỘC' },
  hudShield: { en: 'SHIELD', vi: 'KHIÊN' },
  hudSafe: { en: 'LOW', vi: 'THẤP' },
  hudAlert: { en: 'HIGH', vi: 'CAO' },
  hudHerbs: { en: 'Herbs', vi: 'Dược' },
  hudPills: { en: 'Pills', vi: 'Đan' },
  hudTali: { en: 'Tali', vi: 'Phù' },
  hudDew: { en: 'Dew', vi: 'Sương' },
  hudCompanion: { en: 'Iron Echo', vi: 'Hắc Thiết' },

  // Prologue
  prologueBadge: {
    en: 'PROLOGUE · 200 YEARS LATER · SHATTERED STAR SEA',
    vi: 'MỞ MÀN · 200 NĂM SAU · LOẠN TINH HẢI',
  },
  prologueObj: {
    en: 'Survive & strike the Abyssal Sea-Beast! (Test Core skills)',
    vi: 'Sinh tồn & tấn công Hải Thú Vương! (Thử kỹ năng Kết Đan)',
  },
  prologueBoss: { en: 'Abyssal Sea-Beast', vi: 'Hải Thú Vương' },
  prologueFlash: {
    en: 'Two hundred years earlier, he was only a barefoot village boy...',
    vi: 'Hai trăm năm trước, hắn chỉ là một thiếu niên chân đất làng quê...',
  },

  // Valley Hub
  valleyBadge: {
    en: 'ACT I · SEVEN-PEAK MEDICINE VALLEY',
    vi: 'CHƯƠNG 1 · THẤT SƠN NAM DƯỢC CỐC',
  },
  valleyObj1: {
    en: 'Gather 3 Spirit Herbs [E] · Speak to Physician Mac Sau',
    vi: 'Hái 3 Linh Thảo [E] · Gặp Lão Y Sư Mạc Sầu',
  },
  valleyObj2: {
    en: 'Use the Dew-Jade Gourd [2 / GOURD] to ripen herbs & brew a Pill',
    vi: 'Dùng Bầu Ngọc Thanh Sương [2 / NGỌC] thúc dược & luyện đan',
  },
  valleyObj3: {
    en: 'Break through to Spring Art Lv.4+ and confront Mac Sau [E]',
    vi: 'Đột phá Trường Xuân Tầng 4+ rồi đối đầu Mạc Sầu [E]',
  },
  valleyObj4: {
    en: 'Enter the Eastern Pavilion [E] to face Mac Sau!',
    vi: 'Vào Đông Đình [E] đối mặt Mạc Sầu!',
  },
  valleyInteractGourd: {
    en: 'Dew-Jade Gourd: Ripen Herbs & Brew Pills',
    vi: 'Bầu Ngọc Thanh Sương: Thúc Dược & Luyện Đan',
  },
  valleyPromptTalk: { en: '[E] Speak', vi: '[E] Nói chuyện' },
  valleyPromptHarvest: { en: '[E] Harvest Herb', vi: '[E] Hái Thảo Dược' },
  valleyPromptPavilion: { en: '[E] Enter Mac Sau Pavilion', vi: '[E] Vào Đông Đình Mạc Sầu' },
  valleyPromptPeak: { en: '[E] Ascend Sunset Peak', vi: '[E] Lên Đỉnh Lạc Nhật' },
  valleyNotReady: {
    en: 'Need Spring Art Lv.4 & at least 1 Antidote Pill!',
    vi: 'Cần Trường Xuân Tầng 4 & ít nhất 1 Đan dược!',
  },
  gourdTitle: {
    en: 'DEW-JADE GOURD · ALCHEMY',
    vi: 'BẦU NGỌC THANH SƯƠNG · LUYỆN ĐAN',
  },
  gourdTip: {
    en: 'Secret dew ripens mountain herbs 100 years in a single breath.',
    vi: 'Giọt sương bí ẩn thúc chín Nam dược trăm năm chỉ trong một hơi thở.',
  },
  gourdBtnRipen: {
    en: 'Drip Dew → +2 Herbs',
    vi: 'Nhỏ Sương → +2 Dược',
  },
  gourdBtnBrew: {
    en: 'Brew Pill (2 Herbs → +1 Pill, +1 Lv)',
    vi: 'Luyện Đan (2 Dược → +1 Đan, +1 Tầng)',
  },
  gourdBtnTali: {
    en: 'Draw Talisman (1 Herb → +2 Tali)',
    vi: 'Vẽ Phù (1 Dược → +2 Phù)',
  },
  gourdBtnClose: { en: 'CLOSE', vi: 'ĐÓNG' },
  gourdBtnNeedDew: { en: 'No Dew left', vi: 'Hết sương' },
  gourdBtnNeedHerb: { en: 'Need more herbs', vi: 'Thiếu dược liệu' },
  retreatBanner: {
    en: 'TACTICAL RETREAT! Loot secured — Exposure reset.',
    vi: 'CHẠY BO THÀNH CÔNG! Giữ trọn chiến lợi phẩm — giảm Lộ Bài.',
  },

  // NPCs
  npcVoPhiVu: { en: 'Vo Phi Vu', vi: 'Võ Phi Vũ' },
  npcLeThiet: { en: 'Le Thiet', vi: 'Lê Thiết' },
  npcMacSau: { en: 'Mac Sau', vi: 'Mạc Sầu' },
  npcVoPhiVuLine: {
    en: 'Moc, stay alert. Le Thiet vanished after Master Mac returned with a silent iron guard...',
    vi: 'Mộc, cẩn thận đó. Lê Thiết mất tích ngay sau khi lão Mạc đưa về tên hộ vệ câm lặng...',
  },
  npcLeThietLine: {
    en: 'Keep practicing your footwork, brother. Something feels wrong inside the eastern pavilion.',
    vi: 'Huynh đệ cứ luyện kỹ bộ pháp. Ta thấy Đông Đình của sư phụ có mùi chẳng lành.',
  },
  npcMacSauIntro: {
    en: 'Drink this Bone-Biting Pill, boy. Reach Spring Art Lv.4 before the poison claims you — or perish!',
    vi: 'Uống Phệ Cốt Hoàn đi, tiểu tử. Luyện Trường Xuân lên Tầng 4 trước khi độc phát — không thì chết!',
  },
  npcMacSauReady: {
    en: 'Heh... Lv.4 already? Come into the Eastern Pavilion. Let me inspect your vessel!',
    vi: 'Hừ... đã Tầng 4 rồi sao? Vào Đông Đình đi. Để ta kiểm tra thân thể ngươi!',
  },

  // Boss 1: Mac Sau
  boss1Badge: {
    en: 'BOSS I · EASTERN PAVILION · POSSESSION TRAP',
    vi: 'BOSS 1 · ĐÔNG ĐÌNH · CẠM BẪY ĐOẠT XÁ',
  },
  boss1Name: { en: 'Physician Mac Sau', vi: 'Lão Y Sư Mạc Sầu' },
  boss1Obj: {
    en: 'Defeat Mac Sau! Dash away from Poison Rings & shatter his Possession.',
    vi: 'Hạ gục Mạc Sầu! Chạy Bo né Vòng Độc & phá vòng Đoạt Xá.',
  },
  boss1QtePrompt: {
    en: 'POSSESSION! TAP [STRIKE / SPACE] RAPIDLY!',
    vi: 'ĐOẠT XÁ! NHẤN [ĐÁNH / SPACE] LIÊN TỤC!',
  },
  boss1Won: {
    en: 'You claimed the Cultivation Scroll & awakened Iron Echo!',
    vi: 'Thu được Di Thư Tu Tiên & đánh thức khôi lỗi Hắc Thiết!',
  },

  // Boss 2: Sunset Peak
  boss2Badge: {
    en: 'CLIMAX · SUNSET PEAK · GOLDEN-BELL ENVOY',
    vi: 'CAO TRÀO · ĐỈNH LẠC NHẬT · KIM QUANG SỨ',
  },
  boss2Name: { en: 'Golden-Bell Envoy', vi: 'Kim Quang Sứ' },
  boss2Obj: {
    en: 'Break his Golden Shield with Talismans [L] & fight beside Iron Echo!',
    vi: 'Phá Kim Chung Tráo bằng Phù Lục [L] & phối hợp cùng Hắc Thiết!',
  },
  boss2ShieldHint: {
    en: 'Shield up! Use TALISMAN [L] to crack it!',
    vi: 'Khiên vàng đang bật! Dùng PHÙ [L] để phá!',
  },
  boss2RetreatGate: {
    en: 'RETREAT GATE (Keep Loot)',
    vi: 'CỔNG RÚT LUI (Giữ Đồ)',
  },

  // Victory
  victoryTitle: {
    en: 'CHAPTER 1 CLEARED',
    vi: 'HOÀN THÀNH CHƯƠNG 1',
  },
  victorySub: {
    en: 'Seven-Peak Origin (v0.1 · Ep 1–6) — Chapter 2 Coming Soon',
    vi: 'Thất Sơn Khởi Nguồn (v0.1 · Tập 1–6) — Chương 2 Sắp Ra Mắt',
  },
  victoryQuote: {
    en: '"I am no prodigy. I survive by caution, patience, and knowing when to run."',
    vi: '"Ta chẳng phải thiên tài. Ta sống sót nhờ cẩn trọng, nhẫn nại, và biết lúc nào nên chạy bo."',
  },
  statTime: { en: 'Clear Time', vi: 'Thời Gian' },
  statDashes: { en: 'Chạy Bo Dashes', vi: 'Lần Chạy Bo' },
  statHerbs: { en: 'Herbs Gathered', vi: 'Linh Thảo Thu' },
  statPills: { en: 'Pills Brewed', vi: 'Đan Đã Luyện' },
  statExposure: { en: 'Peak Exposure', vi: 'Đỉnh Lộ Bài' },
  statRetreats: { en: 'Tactical Retreats', vi: 'Lần Rút Lui' },
  btnReplay: { en: 'PLAY AGAIN', vi: 'CHƠI LẠI' },
  btnTitle: { en: 'TITLE SCREEN', vi: 'MÀN TIÊU ĐỀ' },
} as const;

export type TextKey = keyof typeof DICT;

export function t(key: TextKey, lang: Lang): string {
  return DICT[key][lang];
}
