# Maminati Invitation

Dua pilihan untuk membuat undangan pernikahan digital dengan HTML, CSS dan JavaScript. Seluruh contoh memakai data rekaan.

| Pilihan | Mulai dari sini | Fitur |
| --- | --- | --- |
| Seri Surat | [index.html](index.html) | Amplop, hitung mundur, unduhan kalender dan draf balasan. Bisa dibuka langsung. |
| Katalog 18 tema | [Panduan koleksi](koleksi/README.md) | Tema interaktif, katalog, halaman usaha dan alat pembuat tautan tamu. |

![Contoh tema Kraton](koleksi/og.jpg)

Untuk menjelajahi katalog, jalankan `python -m http.server 8080 --bind 127.0.0.1` dari folder utama. Buka [katalog](http://127.0.0.1:8080/koleksi/tema/) atau [alat tautan tamu](http://127.0.0.1:8080/koleksi/alat/tautan-tamu.html) di komputer yang sama. Gunakan data contoh. Nama pada tautan dapat terbaca oleh penerima dan, untuk parameter kueri, oleh server situs.

Jalankan `node test-collection.cjs` untuk memeriksa kelengkapan tema, referensi lokal, huruf dan dokumen lisensi. [Lisensi pihak ketiga](koleksi/THIRD_PARTY_NOTICES.md) tetap berlaku untuk masing-masing huruf.

## Seri Surat

Template undangan pernikahan berbahasa Indonesia dengan sampul amplop, agenda, hitung mundur, ekspor kalender dan balasan yang bisa disalin. Diadaptasi dari tema *Surat Cinta* milik Maminati Studio. Semua nama dan tempat dalam contoh ini rekaan.

**A static, offline-friendly invitation template.** No npm install, remote fonts, analytics or backend. Dates include an explicit timezone offset and the calendar file uses UTC.

### Coba langsung

1. Unduh ZIP dari menu **Code** di GitHub, lalu ekstrak.
2. Buka `index.html` di browser. Tekan **Buka undangan**.
3. Tambahkan `#to=Keluarga%20Contoh` di akhir alamat halaman untuk mencoba sapaan khusus.
4. Coba **Simpan ke kalender**. Berkas `undangan.ics` mencakup semua acara. Bagian **Tulis balasan** menyiapkan teks yang dikirim sendiri oleh tamu.

### Ubah acara

Edit [event.js](event.js). Isi dua nama pendek pada `couple`, paragraf pembuka pada `message`, lalu urutkan `sessions` dari waktu paling awal. Isi minimal satu sesi. Gunakan zona dan offset yang sesuai.

| Waktu | zone | Contoh start |
| --- | --- | --- |
| WIB | Asia/Jakarta | 2028-10-14T08:00:00+07:00 |
| WITA | Asia/Makassar | 2028-10-14T08:00:00+08:00 |
| WIT | Asia/Jayapura | 2028-10-14T08:00:00+09:00 |

Ubah warna di awal [style.css](style.css). Untuk situs statis, unggah hanya `index.html`, `style.css`, `event.js`, `invitation.js` dan `LICENSE` ke folder yang sama. Gunakan HTTPS agar penyalinan teks tersedia di browser yang mendukungnya.

### Privasi dan pengujian

Data yang diterbitkan pada situs dapat dibaca pengunjung. Hindari memasukkan nomor rekening, daftar tamu, nomor telepon pribadi atau alamat rumah ke repositori publik. Sapaan pada fragmen URL tetap terlihat bagi siapa pun yang memperoleh tautan. Teks balasan tidak dikirim ke server oleh template ini.

Jalankan `node test.js` dengan Node.js 20+ untuk menguji sapaan, pergantian waktu acara dan format kalender. Coba juga navigasi keyboard, nama panjang dan layar ponsel sebelum menerbitkan.

[Kontribusi](CONTRIBUTING.md) · [Lisensi MIT](LICENSE)
