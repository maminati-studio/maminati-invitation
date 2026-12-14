# Maminati Invitation · Katalog 18 tema

Kumpulan 18 tema undangan pernikahan digital yang ringan dibuka di HP, lengkap dengan halaman katalog, halaman usaha, dan alat untuk membuat tautan bernama bagi setiap tamu. Dibuat dengan HTML, CSS, dan JavaScript biasa: tanpa framework, tanpa langkah build, tanpa server.

Proyek ini adalah versi open source dari undangan digital yang dibuat untuk Maminati Studio. Semua nama, tanggal, alamat, nomor rekening, dan ucapan di dalamnya adalah contoh fiktif. Foto, lagu, dan data pasangan asli tidak disertakan.

## Mencoba

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Lalu buka:

- `http://127.0.0.1:8080/` – halaman usaha undangan
- `http://127.0.0.1:8080/tema/` – katalog 18 tema
- `http://127.0.0.1:8080/tema/kraton.html?to=Bapak+Andi` – contoh undangan dengan nama tamu di sampul
- `http://127.0.0.1:8080/alat/tautan-tamu.html` – daftar tamu dan pembuat pesan WhatsApp

## Fitur

**Tema (folder `tema/`)**
- 18 tema: 4 simpel, 7 elegan, 7 interaktif (antara lain pintu gebyok, amplop bersegel, paspor, bioskop, obrolan chat, piringan hitam, dan permainan piksel).
- Nama tamu otomatis di sampul dari alamat `?to=Nama+Tamu`.
- Animasi membuka undangan, hitung mundur, kartu gosok tanggal, efek partikel, dan gerak miring HP.
- Musik latar yang dibangkitkan browser (piano, kotak musik, gamelan, gambus, chiptune, lofi), jadi tidak ada berkas lagu yang perlu diunduh.
- Ilustrasi pasangan tanpa wajah sebagai pengganti foto.
- Tombol buka lokasi di Google Maps dan simpan ke Google Calendar.
- Amplop digital dengan tombol salin nomor rekening.
- Formulir ucapan dan konfirmasi kehadiran. Di versi ini ucapan hanya tersimpan di HP tamu (mode contoh); lihat bagian "Menyimpan ucapan" di bawah.
- Menghormati pengaturan "kurangi gerakan" di perangkat.

**Halaman lain**
- `index.html`: halaman usaha (fitur, contoh karya, cara pesan, tombol WhatsApp).
- `tema/index.html`: katalog tema dengan filter kategori.
- `alat/tautan-tamu.html`: daftar tamu per kelompok, tautan bernama otomatis, teks pesan WhatsApp yang bisa diubah, tanda "sudah dikirim", dan tambah tamu. Data tersimpan di browser pemakai saja.

## Membuat undangan baru

1. Salin salah satu tema, misalnya `tema/kraton.html`, menjadi `tema/nama-pasangan.html`.
2. Di bagian bawah berkas, ubah pengaturan di `Inv.init({...})`:
   - `couple`: nama lengkap kedua mempelai
   - `date`: tanggal dan jam acara, misalnya `"2027-03-14T08:00:00+07:00"`
   - `place`: nama tempat untuk Google Maps dan Calendar
   - `title`, `music` (`piano`, `musicbox`, `gamelan`, `gambus`, `chip`, `lofi`, atau `none`), dan `colors`
3. Ganti teks di HTML: nama, orang tua, ayat atau kutipan, jadwal acara, dan alamat.
4. Isi nomor rekening lewat argumen kedua `Inv.gifts`, misalnya `Inv.gifts("#kado", [{ b: "Nama Bank", no: "1234567890", a: "Atas Nama" }])`, atau hapus bagian amplop. Tanpa argumen kedua, rekening contoh fiktif yang tampil.
5. Bila memakai foto atau lagu sendiri, pastikan ada izin dari pasangan dan lisensi untuk lagunya.

## Pengaturan

| Berkas | Yang diubah |
|---|---|
| `tema/core.js` (baris awal) | `BRAND` (nama usaha) dan `WA` (nomor WhatsApp, format 62...). `WA` kosong menyembunyikan tombol "Pesan tema ini". |
| `index.html` (objek `USAHA` di bawah) | nama usaha, nomor WhatsApp, dan teks pesan. |
| `tema/index.html` (konstanta `WA`) | nomor WhatsApp di katalog. |
| `alat/tautan-tamu.html` | `BASE` (alamat undangan), `DATA` (daftar tamu), dan teks pesan bawaan. |

## Menyimpan ucapan

Fungsi `Inv.wishes(...)` di `tema/core.js` saat ini menyimpan ucapan di `localStorage` tamu. Untuk undangan sungguhan, ucapan perlu dikirim ke tempat penyimpanan bersama, misalnya Google Form yang hasilnya masuk ke Google Sheet, atau database seperti Supabase. Jangan menaruh kunci rahasia di berkas HTML atau JS.

## Memasang di internet

Folder ini bisa langsung dipasang di Cloudflare Pages, Netlify, GitHub Pages, atau hosting biasa. Di Cloudflare Pages: kosongkan build command dan isi output directory dengan `/`.

## Privasi

Undangan sungguhan berisi data pribadi (nama keluarga, alamat, nomor rekening, foto). Simpan undangan klien di repositori privat atau di luar repositori ini, dan jangan commit daftar tamu. Lihat [.gitignore](../.gitignore).

## Lisensi

Kode berlisensi MIT (lihat [LICENSE](../LICENSE)). Huruf di `tema/fonts/` memakai SIL Open Font License 1.1 dan satu huruf memakai Apache License 2.0; rinciannya di `THIRD_PARTY_NOTICES.md`.
