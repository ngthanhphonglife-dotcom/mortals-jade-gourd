# Mortal's Jade Gourd (*Phàm Nhân Ngọc Hồ*)

**Landscape 16:9 2.5D Cultivation Action-RPG** built with **TypeScript + Vite + Phaser 3**, designed for **Web (GitHub Pages)** and **iOS (Capacitor → TestFlight → App Store International, excluding Vietnam)**.

## v0.1 Vertical Slice — Seven-Peak Origin (Act I)
- **Landscape 1280×720** with iOS safe-area support, touch virtual joystick + thumb action arc, and desktop keyboard controls.
- **Cold Open Flash-Forward:** 200 years later in the *Shattered Star Sea*, battle the **Abyssal Sea-Beast** with Core-stage bolts before flashing back to the mountain village origin.
- **Seven-Peak Medicine Valley:** Gather Spirit Herbs, meet *Vo Phi Vu*, *Le Thiet*, and *Physician Mac Sau*, manage the **Poison Countdown**, and wield the **Dew-Jade Gourd** (drip dew → ripen herbs → brew pills → break through Spring Art Lv.4+ → draw talismans).
- **Boss I — Physician Mac Sau:** Dodge poison rings, shatter his **Possession QTE**, claim the Cultivation Scroll, and awaken **Iron Echo** (AI puppet companion).
- **Climax — Sunset Peak (Golden-Bell Envoy):** Break his Golden Shield with Talismans while Iron Echo fights beside you, or take the **Retreat Gate ("Chạy Bo")** to secure your loot and drop Exposure.
- **Bilingual UI:** English (default for international App Store) & Vietnamese toggle (`VI / EN`).
- **Procedural Audio:** Pentatonic bamboo-zither ambiance & SFX via Web Audio API (zero copyrighted music).

## Controls
- **Touch (iOS):** Left virtual joystick + right thumb arc (`STRIKE`, `SKILL`, `TALI`, `DASH`), center pouch (`PILL`, `GOURD`, `USE`).
- **Keyboard (Web):** `WASD` / Arrows move · `J` Strike · `K` Skill · `L` Talisman · `Space` Dash (Chạy Bo) · `1` Pill · `2` Gourd · `E` Interact.

## Local Dev
```bash
npm install
npm run dev     # start dev server
npm run build   # typecheck + production bundle -> dist/
```

## App Store Publishing Note
- Target market: **International**, explicitly **excluding Vietnam** under App Store Connect → Pricing & Availability.
- See `docs/APP_STORE_CHECKLIST.md` and `docs/ASSET_PROMPTS.md` for optional Gemini art upgrade prompts & Apple signing setup.
