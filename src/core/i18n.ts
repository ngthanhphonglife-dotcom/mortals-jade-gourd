export type Lang = 'en' | 'vi';

const DICT = {
  titleMain: {
    en: "Mortal's Jade Gourd",
    vi: 'Phàm Nhân Ngọc Hồ',
  },
  titleSub: {
    en: 'v1.0 Full Edition · 10 Chapters (Ep 1–205 Blueprint)',
    vi: 'v1.0 Bản Đầy Đủ · Trọn 10 Chương (Cấu Trúc Tập 1–205)',
  },
  btnPlay: { en: 'NEW JOURNEY', vi: 'KHỞI HÀNH' },
  btnContinue: { en: 'CONTINUE', vi: 'TIẾP TỤC' },
  btnMap: { en: 'WORLD MAP (CH 1–10)', vi: 'BẢN ĐỒ 10 CHƯƠNG' },
  btnLang: { en: 'VI / EN', vi: 'EN / VI' },
  btnSoundOn: { en: 'AUDIO: ON', vi: 'ÂM: BẬT' },
  btnSoundOff: { en: 'AUDIO: OFF', vi: 'ÂM: TẮT' },
  btnSkip: { en: 'SKIP »', vi: 'BỎ QUA »' },
  btnNext: { en: 'NEXT »', vi: 'TIẾP »' },
  btnBack: { en: '« BACK', vi: '« QUAY LẠI' },
  controlsHint: {
    en: 'WASD Move · J Strike · K Skill · L Talisman · Space Dash · 1 Pill · 2 Gourd · E Interact · M Map',
    vi: 'WASD Di chuyển · J Đánh · K Chiêu · L Phù · Space Chạy Bo · 1 Đan · 2 Ngọc · E Tương tác · M Bản đồ',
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
  realmCore: { en: 'Core Vision (Ep 1)', vi: 'Kết Đan (Ảo Ảnh Tập 1)' },

  // HUD
  hudHp: { en: 'HP', vi: 'SINH' },
  hudQi: { en: 'QI', vi: 'LINH' },
  hudExposure: { en: 'EXPOSURE', vi: 'LỘ BÀI' },
  hudPoison: { en: 'POISON', vi: 'ĐỘC' },
  hudHerbs: { en: 'Herb', vi: 'Dược' },
  hudPills: { en: 'Pill', vi: 'Đan' },
  hudTali: { en: 'Tali', vi: 'Phù' },
  hudDew: { en: 'Dew', vi: 'Sương' },
  hudStones: { en: 'Stone', vi: 'Linh' },
  hudCompanion: { en: 'Iron Echo', vi: 'Hắc Thiết' },
  hudFox: { en: 'Moon-Fox', vi: 'Ngân Hồ' },

  // World map
  mapTitle: { en: 'CULTIVATION JOURNEY · EP 1 – 205', vi: 'HÀNH TRÌNH TU TIÊN · TẬP 1 – 205' },
  mapSub: {
    en: 'Play sequentially or select any chapter to experience all 10 arcs & artifact upgrades.',
    vi: 'Chơi liền mạch từ đầu hoặc chọn trực tiếp bất kỳ chương nào trong trọn bộ 10 phần.',
  },
  mapArtifacts: { en: 'Unlocked Artifacts', vi: 'Pháp Bảo Đã Mở' },
  mapEnter: { en: 'ENTER', vi: 'VÀO CHƯƠNG' },

  // Prologue
  prologueBadge: {
    en: 'PROLOGUE · 200 YEARS LATER · SHATTERED STAR SEA (EP 1)',
    vi: 'MỞ MÀN · 200 NĂM SAU · LOẠN TINH HẢI (TẬP 1)',
  },
  prologueObj: {
    en: 'Survive & strike the Abyssal Sea-Beast! (Test Core-stage power)',
    vi: 'Sinh tồn & đánh Hải Thú Vương! (Thử kỹ năng Kết Đan)',
  },
  prologueBoss: { en: 'Abyssal Sea-Beast', vi: 'Hải Thú Vương' },
  prologueFlash: {
    en: 'Two hundred years earlier, he was only a barefoot village boy...',
    vi: 'Hai trăm năm trước, hắn chỉ là thiếu niên chân đất nơi làng quê heo hút...',
  },

  // Valley Hub (Ch.1)
  valleyBadge: {
    en: 'CH 1 · SEVEN-PEAK MEDICINE VALLEY (EP 1–3)',
    vi: 'CH 1 · THẤT SƠN NAM DƯỢC CỐC (TẬP 1–3)',
  },
  valleyObj1: {
    en: 'Gather Spirit Herbs [E] · Speak to Physician Mac Sau',
    vi: 'Hái Linh Thảo [E] · Gặp Lão Y Sư Mạc Sầu',
  },
  valleyObj2: {
    en: 'Use Dew-Jade Gourd [2 / GOURD] to ripen herbs & brew a Pill',
    vi: 'Dùng Bầu Ngọc [2 / NGỌC] thúc dược & luyện đan',
  },
  valleyObj4: {
    en: 'Enter Eastern Pavilion [E] to face Mac Sau!',
    vi: 'Vào Đông Đình [E] đối mặt Mạc Sầu!',
  },
  valleyPromptTalk: { en: '[E] Speak', vi: '[E] Nói chuyện' },
  valleyPromptHarvest: { en: '[E] Harvest Herb', vi: '[E] Hái Thảo Dược' },
  valleyPromptPavilion: { en: '[E] Enter Mac Sau Pavilion', vi: '[E] Vào Đông Đình Mạc Sầu' },
  valleyNotReady: {
    en: 'Need Spring Art Lv.4 & at least 1 Pill!',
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
  gourdBtnRipen: { en: 'Drip Dew → +2 Herbs', vi: 'Nhỏ Sương → +2 Dược' },
  gourdBtnBrew: { en: 'Brew Pill (2 Herbs → +1 Pill, +1 Lv)', vi: 'Luyện Đan (2 Dược → +1 Đan, +1 Tầng)' },
  gourdBtnTali: { en: 'Draw Talisman (1 Herb → +2 Tali)', vi: 'Vẽ Phù (1 Dược → +2 Phù)' },
  gourdBtnNeedDew: { en: 'No Dew left', vi: 'Hết sương' },
  gourdBtnNeedHerb: { en: 'Need more herbs', vi: 'Thiếu dược liệu' },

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
    en: 'Drink this Bone-Biting Pill, boy. Reach Lv.4 before the poison claims you — or perish!',
    vi: 'Uống Phệ Cốt Hoàn đi, tiểu tử. Luyện lên Tầng 4 trước khi độc phát — không thì chết!',
  },
  npcMacSauReady: {
    en: 'Heh... Lv.4 already? Enter the Eastern Pavilion. Let me inspect your vessel!',
    vi: 'Hừ... đã Tầng 4 rồi sao? Vào Đông Đình đi. Để ta kiểm tra thân thể ngươi!',
  },

  // Boss 1: Mac Sau
  boss1Badge: {
    en: 'CH 1 · EASTERN PAVILION · POSSESSION TRAP (EP 4)',
    vi: 'CH 1 · ĐÔNG ĐÌNH · CẠM BẪY ĐOẠT XÁ (TẬP 4)',
  },
  boss1Name: { en: 'Physician Mac Sau', vi: 'Lão Y Sư Mạc Sầu' },
  boss1Obj: {
    en: 'Defeat Mac Sau! Dash from Poison Rings & shatter his Possession.',
    vi: 'Hạ Mạc Sầu! Chạy Bo né Vòng Độc & phá vòng Đoạt Xá.',
  },
  boss1QtePrompt: {
    en: 'POSSESSION! TAP [STRIKE / SPACE] RAPIDLY!',
    vi: 'ĐOẠT XÁ! NHẤN [ĐÁNH / SPACE] LIÊN TỤC!',
  },
  boss1Won: {
    en: 'Cultivation Scroll claimed & Iron Echo awakened!',
    vi: 'Thu Di Thư Tu Tiên & đánh thức Hắc Thiết!',
  },

  // Boss 2: Sunset Peak
  boss2Badge: {
    en: 'CH 1 CLIMAX · SUNSET PEAK (EP 5–6)',
    vi: 'CAO TRÀO CH 1 · ĐỈNH LẠC NHẬT (TẬP 5–6)',
  },
  boss2Name: { en: 'Golden-Bell Envoy', vi: 'Kim Quang Sứ' },
  boss2Obj: {
    en: 'Crack Golden Shield with Talismans [L] alongside Iron Echo!',
    vi: 'Phá Kim Chung Tráo bằng Phù [L] cùng Hắc Thiết!',
  },
  boss2ShieldHint: {
    en: 'Shield up! Use TALISMAN [L] to crack it!',
    vi: 'Khiên vàng đang bật! Dùng PHÙ [L] để phá!',
  },
  boss2RetreatGate: { en: 'RETREAT (Keep Loot)', vi: 'CHẠY BO (Giữ Đồ)' },

  // Chapter 2: Market & Extraction
  marketBadge: {
    en: 'CH 2 · VAN AN CITY & FAIRY MARKET (EP 7–11)',
    vi: 'CH 2 · VẠN AN THÀNH & CHỢ TIÊN TAM SƠN (TẬP 7–11)',
  },
  marketTitle: {
    en: 'MARKET · SECT · KARMA CHOICES',
    vi: 'CHỢ TIÊN · TÔNG MÔN · NHÂN QUẢ',
  },
  extractionBadge: {
    en: 'CH 2 · CRIMSON-WOOD EXTRACTION (EP 12–17)',
    vi: 'CH 2 · RỪNG CẤM HUYẾT MỘC (TẬP 12–17)',
  },
  extractionObj: {
    en: 'Collect 3 Foundation Cores [E] & reach the Jade Exit Gate! Avoid rival cultivators.',
    vi: 'Thu 3 Chủ Dược Trúc Cơ [E] & chạy về Cổng Ngọc! Né tu sĩ tranh đoạt.',
  },

  // Chapter 3: Siege Escape
  siegeBadge: {
    en: 'CH 3 · BETRAYAL AT YAN FORTRESS (EP 18–21)',
    vi: 'CH 3 · YẾN THÀNH PHÁ VÂY (TẬP 18–21)',
  },
  siegeObj: {
    en: 'Shatter 3 Array Pillars to break the ambush barrier, then Escape right!',
    vi: 'Phá 3 Trụ Trận Pháp mở đường, rồi Chạy Bo thoát qua cổng phải!',
  },

  // Victory
  victoryTitle: {
    en: 'JOURNEY MILESTONE COMPLETE',
    vi: 'HOÀN THÀNH ĐẠI HÀNH TRÌNH 205 TẬP',
  },
  victorySub: {
    en: 'Mortal’s Jade Gourd v1.0 · All 10 Chapters (Ep 1–205 Blueprint)',
    vi: 'Phàm Nhân Ngọc Hồ v1.0 · Trọn 10 Chương (Cấu Trúc Tập 1–205)',
  },
  victoryQuote: {
    en: '"I am no prodigy. I survive by caution, patience, and knowing when to run."',
    vi: '"Ta chẳng phải thiên tài. Ta sống sót nhờ cẩn trọng, nhẫn nại, và biết lúc nào nên chạy bo."',
  },
  statTime: { en: 'Total Time', vi: 'Tổng Thời Gian' },
  statDashes: { en: 'Chạy Bo Dashes', vi: 'Lần Chạy Bo' },
  statHerbs: { en: 'Herbs Gathered', vi: 'Linh Thảo Thu' },
  statPills: { en: 'Pills Brewed', vi: 'Đan Đã Luyện' },
  statExposure: { en: 'Peak Exposure', vi: 'Đỉnh Lộ Bài' },
  statRetreats: { en: 'Bosses Slain', vi: 'Boss Đã Hạ' },
  btnReplay: { en: 'PLAY AGAIN', vi: 'CHƠI LẠI' },
  btnTitle: { en: 'TITLE SCREEN', vi: 'MÀN TIÊU ĐỀ' },
} as const;

export type TextKey = keyof typeof DICT;

export function t(key: TextKey, lang: Lang): string {
  return DICT[key][lang];
}
