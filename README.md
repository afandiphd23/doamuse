# App Doa — Pakej Sedia Deploy ke Render.com

Ini ialah versi **standalone** App Doa (Vite + React) yang boleh dideploy
sendiri ke **Render.com** sebagai **Static Site** — percuma dan tanpa pelayan
(backend).

Struktur app sama seperti versi Muse:

1. **Halaman Utama (landing page)** — Doa Nabi Musa AS dipaparkan penuh
   (Arab, Rumi, maksud, sumber Surah al-Qasas ayat 24) dengan butang
   **Mula Sekarang** dan **Lihat Senarai 100 Doa**, serta ringkasan 3 ciri utama.
2. **Papan Pemuka (dashboard)** — hero doa, Kira Bacaan, Kisah di Sebalik Doa,
   Amalkan Doa Ini, Hajat Saya dan Penghayatan. Bar navigasi melekat di atas:
   Halaman Utama, Papan Pemuka, Senarai Doa.
3. **Senarai Doa** — Koleksi 100 Doa daripada al-Quran dan hadis (10 kategori),
   boleh dicari mengikut kata kunci (tajuk / Rumi / maksud / sumber), ditapis
   mengikut kategori, dibuka satu persatu (Arab, Rumi, maksud, sumber) dan
   disalin dengan satu butang.

## ⚠️ Perbezaan penting: localStorage

Render Static Site **tiada backend/pelayan**. Jadi, dalam versi ini:

- **Kira Bacaan** dan **Hajat Saya** disimpan dalam **localStorage** —
  iaitu dalam pelayar (browser) pada peranti anda sendiri.
- Dalam versi Muse, kedua-duanya disimpan pada pelayan Muse.
- Kesan praktikalnya:
  - Kiraan dan hajat **tidak berpindah** antara telefon dan komputer —
    setiap pelayar ada simpanannya sendiri.
  - Jika anda kosongkan data pelayar (clear site data), kiraan dan hajat
    akan hilang.
  - Kiraan hari ini tetap ditetapkan semula secara automatik pada hari
    baharu, dan jumlah keseluruhan tetap disimpan — sama seperti versi Muse.
    Sasaran bacaan 33 / 100 / 1000 juga sama.

Semua kandungan doa adalah tetap (hardcoded dalam app) — tiada internet
diperlukan untuk membaca doa selepas app dimuatkan, kecuali fon Arab (Amiri)
yang dimuatkan daripada Google Fonts.

---

## Langkah 1 — Ekstrak fail ZIP

1. Cari fail `app-doa-render.zip`.
2. Klik kanan fail itu → **Extract All…**
3. Pilih folder, contohnya `Documents\app-doa`.
4. Klik **Extract**.
5. Buka folder hasil ekstrak. Anda patut nampak fail-fail ini:
   `package.json`, `index.html`, `render.yaml`, `README.md` dan folder `src`.

> **Penting:** Upload kandungan folder ini ke GitHub — `package.json` mesti
> berada di peringkat paling atas (root) repositori, BUKAN di dalam folder lain.

## Langkah 2 — Buat repositori di GitHub

1. Buka https://github.com dan log masuk.
2. Klik butang **+** di penjuru atas kanan → **New repository**.
3. Isi **Repository name**: `app-doa`
4. Pilih **Public**.
5. JANGAN tandakan "Add a README file" (folder ini sudah ada README sendiri).
6. Klik **Create repository**.

## Langkah 3 — Upload fail ke GitHub

1. Pada halaman repositori yang baru dibuat, klik pautan
   **uploading an existing file**.
2. Seret (drag) SEMUA fail dan folder daripada folder ekstrak tadi
   (Langkah 1) ke dalam kotak upload di GitHub:
   `package.json`, `package-lock.json` (jika ada), `index.html`,
   `vite.config.js`, `render.yaml`, `.gitignore`, `README.md` dan folder `src`.
3. Tunggu sehingga semua fail selesai dimuat naik.
4. Di bahagian bawah, klik butang hijau **Commit changes**.

> Nota: Fail `.gitignore` kadang-kadang tersembunyi dalam Windows Explorer.
> Jika tidak nampak, dalam File Explorer klik **View → Show → Hidden items**.
> Jika `.gitignore` terlepas pun tidak mengapa — app tetap berfungsi.

## Langkah 4 — Deploy di Render.com

1. Buka https://dashboard.render.com dan log masuk (boleh guna akaun GitHub).
2. Klik **New** → **Static Site**.
3. Pilih **Connect a repository** dan pilih repositori `app-doa` tadi.
   (Jika Render minta kebenaran akses GitHub, klik **Install / Authorize**.)
4. Isi tetapan berikut:
   - **Name:** `app-doa`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Klik **Create Static Site**.
6. Tunggu sehingga deploy selesai (status bertukar kepada **Live**).
7. Klik pautan app anda, contohnya `https://app-doa.onrender.com` — app sedia digunakan!

> Fail `render.yaml` dalam pakej ini mengandungi tetapan yang sama, jadi
> Render juga boleh membacanya secara automatik jika anda memilih kaedah
> **Blueprint**. Tetapan di Langkah 4 di atas adalah kaedah manual yang sama
> hasilnya.

> Nota tentang `render.yaml`: app ini bertukar paparan menggunakan state
> dalam halaman (bukan URL berasingan), jadi peraturan SPA rewrite
> (`/* → /index.html`) sebenarnya **tidak wajib**. Ia disertakan dalam
> `render.yaml` supaya pautan terus ke mana-mana laluan tetap membuka app —
> tidak memudaratkan dan selamat dibiarkan.

## Langkah 5 — Kemas kini app pada masa depan

1. Edit fail dalam folder app di komputer anda (kod sumber ada dalam `src/`).
2. Upload semula fail yang berubah ke GitHub (buka repositori → **Add file →
   Upload files** → commit).
3. Render akan **deploy semula secara automatik** setiap kali ada commit baharu.

---

## Cuba di komputer sendiri (pilihan)

Perlu Node.js 18 atau lebih baharu (https://nodejs.org).

1. Buka folder app dalam terminal / Command Prompt.
2. Taip arahan ini satu demi satu:

```
npm install
npm run dev
```

3. Buka pautan yang ditunjukkan (biasanya http://localhost:5173).

Untuk semak hasil build produksi:

```
npm run build
npm run preview
```

## Struktur projek

```
index.html          Halaman asas
vite.config.js      Konfigurasi Vite (output: dist)
render.yaml         Tetapan Render Static Site + SPA rewrite
package.json        Skrip & pakej
src/
  main.jsx          Titik masuk app
  App.jsx           Landing, Papan Pemuka, Kira Bacaan, Hajat Saya (localStorage)
  doa-data.js       Koleksi 100 Doa (Arab, Rumi, maksud, sumber, kategori)
  index.css         Gaya — hero hijau zamrud (emerald), fon Arab Amiri
```

## Sumber kandungan

- Doa utama: Doa Nabi Musa AS — Surah al-Qasas, ayat 24 (teks seperti yang
  diberikan oleh pemilik app).
- Koleksi 100 Doa: doa-doa masyhur daripada al-Quran dan hadis sahih, setiap
  satu disertakan sumbernya (surah/ayat atau perawi hadis) dalam app.
