# App Store & TestFlight Setup Checklist (Loại Trừ Việt Nam)

1. **Tài khoản Apple Developer** (99 USD/năm) — đăng ký tại developer.apple.com, bật 2FA.
2. **App Store Connect → My Apps → New App:**
   - Platform: `iOS`
   - Name: `Mortal's Jade Gourd`
   - Primary Language: `English (U.S.)`
   - Bundle ID: `com.ngthanhphong.mortalsjadegourd`
3. **Quan trọng — Loại trừ Việt Nam:**
   - Vào **Pricing and Availability → Availability → Manage → Edit**.
   - **Bỏ chọn `Vietnam`** khỏi danh sách quốc gia phân phối rồi bấm **Save**.
4. **Ký & Build tự động qua GitHub Actions (`ios-testflight.yml`):**
   - Tạo App Store Connect API Key (`.p8`) + Distribution Certificate (`.p12`) + Provisioning Profile (`.mobileprovision`).
   - Thêm các GitHub Secrets vào repo:
     `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_PRIVATE_KEY`, `BUILD_CERT_P12`, `BUILD_CERT_PASSWORD`, `PROVISIONING_PROFILE_BASE64`.
   - Đẩy tag `v0.1.0` hoặc chạy workflow thủ công trên GitHub Actions (macOS runner) để build `.ipa`.
