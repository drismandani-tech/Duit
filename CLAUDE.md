# CLAUDE.md - repo Duit (channel Hidden Mechanics)

Repo ini = channel **BAHASA INGGRIS**, target penonton **Amerika Serikat**.
Peta repo (jangan diubah): Duit, Fakta2 -> bahasa Inggris (AS). Indo -> bahasa Indonesia.

Pemilik repo (Deri) pemula dan membaca bahasa Indonesia: jelaskan semua keputusan kepadanya dalam
bahasa Indonesia sederhana, satu langkah teknis per waktu, tanpa istilah yang tidak dijelaskan.

## Awal setiap sesi (wajib)

```bash
mkdir -p ~/.claude/youtube && cp .claude/youtube/voice.md ~/.claude/youtube/voice.md
```

`.claude/youtube/voice.md` di repo adalah versi utama. Ubah yang di repo, lalu salin ulang.

## Skill yang terpasang (`.claude/skills/`)

- **Remotion** (`remotion-dev/skills`): jalankan `/remotion-best-practices` setiap membuat atau
  mengubah komposisi. Skill remotion-* lain dipakai sesuai kebutuhan.
- **YouTube** (Jakeschincariol/youtube-agent-skill, MIT, lisensi di
  `.claude/skills/LICENSE-youtube-agent-skill.txt`): yt-script, yt-package, yt-viral, yt-retention,
  yt-plan. yt-edit dan yt-shorts sengaja TIDAK dipasang.
- **Earshot** (Leonxlnx/earshot, MIT): skill `earshot` dan `real-sound`. Alatnya dipasang di
  workflow dengan `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"`.
- Versi skill dari pihak ketiga dicatat di `skills-lock.json`. Baca isi skill baru sebelum dipakai.

## ATURAN UMUM

### Footage (urutan sumber)
1. Pixabay
2. Coverr - maks 50 request/jam, wajib cache (`.cache/`), HANYA footage asli; tolak yang berlabel AI.
3. NASA Images - tanpa logo NASA di gambar.
4. Wikimedia Commons - hanya CC0 / Public Domain / CC-BY.
5. Internet Archive - hanya CC0 / Public Domain / CC-BY.

### Suara (urutan sumber)
1. Pixabay
2. `audio/sfx-kit/` (SFX Kit Wyzowl, CC0, sudah ada di repo)
3. Earshot (dibuat dengan kode)
4. Openverse - hanya lisensi yang boleh dipakai komersial.

Musik latar YouTube Audio Library milik Deri ada di `public/music/` (daftar, mood, gain, lisensi: `public/music/LIBRARY.md`). Pakai bervariasi antar video. JANGAN dihapus.

### Aset 3D/ilustrasi
- Boleh: Kenney, Quaternius, KayKit, Poly Haven, ambientCG, Open Peeps, Poly Pizza (CC0/CC-BY).
- DILARANG: lisensi NC, CC-BY-SA, Humaaans, materi berhak cipta, karakter milik orang lain.

### Lisensi & kredit
- Semua CC-BY dicatat di `CREDITS.md` + deskripsi video (UPLOAD.txt).
- File stok TIDAK di-commit (`assets/stock/` ada di `.gitignore`). Commit hanya
  `assets/manifest.json` (sumber, ID, lisensi, URL). Format: `assets/README.md`.

### Secrets
- API key hanya lewat env dari GitHub Secrets: `${{ secrets.PIXABAY_API_KEY }}`,
  `${{ secrets.COVERR_API_KEY }}` (sudah dipasang di `.github/workflows/render.yml`).
- DILARANG menulis atau mencetak key di kode, log, commit, atau chat. Cek keberadaannya hanya dengan
  "set/MISSING". Kalau secret belum ada, laporkan ke Deri; jangan diakali.
- Repo ini PUBLIC: jangan pernah commit `.env`, key, atau token.

### Layout Shorts (9:16, 1080x1920)
- Safe zone teks: x 8%-82%, y <= 76%.
- Tokoh/objek utama di atas garis 65% tinggi layar.

### Render
- Render lewat GitHub Actions (`Render video`), dengan `--gl=swangle`.
- Render penuh (centang "Full render") -> GitHub Release berisi video + `UPLOAD.txt`
  (judul, deskripsi, tag, kredit, catatan "Altered or synthetic content" bila perlu).
  Isi UPLOAD.txt ditulis dulu di `upload/<CompositionId>.txt` (template: `upload/README.md`).

### Konten
- Hindari konten template massal: tiap video harus beda naskah, visual, dan sudut cerita.
- Fakta harus akurat dan terverifikasi dari sumber terbaru; topik uang = fakta/sejarah, bukan
  nasihat keuangan.
- Folder `karakter/` (kalau ada) masih DRAF: jangan dipakai di video, jangan diubah, jangan dihapus,
  kecuali Deri minta.

## KHUSUS REPO INGGRIS (Duit, Fakta2)
- Semua teks layar, narasi, judul, deskripsi, tag: bahasa Inggris (AS).
- Topik dan contoh relevan untuk penonton AS.
- Gaya bahasa: lihat `.claude/youtube/voice.md` (casual American English, kalimat pendek, hook di
  2 detik pertama, satuan imperial + metrik, momen "Wait, what?").
