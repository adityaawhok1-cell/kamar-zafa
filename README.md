# Kamar Zafa 🛏️

Game RPG 2D top-down cozy untuk belajar kosakata Inggris (kamar, taman, Mama, kartu, kuis).
Dibungkus jadi aplikasi Android (APK) otomatis lewat GitHub Actions.

## Cara membuat APK
1. Buat repository baru di GitHub (misalnya `kamar-zafa`).
2. Upload SEMUA isi folder ini (termasuk folder `.github`, `www`, dan `signing`).
3. Buka tab **Actions** → workflow **Build APK Kamar Zafa** akan jalan sendiri (sekitar 5-8 menit).
   Kalau tidak jalan: pilih workflow-nya lalu klik **Run workflow**.
4. Setelah hijau ✅, buka run-nya, scroll ke **Artifacts**, unduh **Kamar-Zafa-APK**.
5. Ekstrak zip-nya, pindahkan `app-debug.apk` ke HP, lalu pasang (izinkan "pasang dari sumber tidak dikenal").

## Mengubah game
Edit file `www/index.html`, commit, dan APK baru akan dibuat otomatis.
APK baru bisa menimpa yang lama karena memakai kunci tetap di `signing/debug.keystore`.

## Catatan
- Suara memakai text-to-speech bawaan Android lewat plugin `@capacitor-community/text-to-speech`.
  Pastikan HP punya suara bahasa Inggris (Pengaturan → Bahasa → Output text-to-speech).
- `signing/debug.keystore` hanya kunci debug. Untuk Play Store, buat kunci rilis terpisah.
