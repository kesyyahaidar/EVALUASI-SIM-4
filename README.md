# UMKM-rotipagi (Website Roti Pagi)

Website one-page berbasis template Creative (Start Bootstrap, Bootstrap 5.2).

## Foto yang harus kamu taruh sendiri (format .jpeg)
Nama file harus persis sama (huruf kecil, ekstensi `.jpeg`, bukan `.jpg`):

| Fungsi | Letak dan nama file |
|---|---|
| Latar jumbotron (banner) | `assets/img/banner.jpeg` |
| Roti Sobek Cokelat | `assets/img/produk/roti-sobek-cokelat.jpeg` |
| Croissant Butter | `assets/img/produk/croissant-butter.jpeg` |
| Donat Gula | `assets/img/produk/donat-gula.jpeg` |
| Roti Tawar Gandum | `assets/img/produk/roti-tawar-gandum.jpeg` |
| Bun Keju | `assets/img/produk/bun-keju.jpeg` |
| Brownies Panggang | `assets/img/produk/brownies-panggang.jpeg` |
| Hampers Lebaran (ilustrasi sementara, boleh ditimpa) | `assets/img/produk/hampers-lebaran.jpeg` |
| Hampers Natal (ilustrasi sementara, boleh ditimpa) | `assets/img/produk/hampers-natal.jpeg` |
| Hampers Imlek (ilustrasi sementara, boleh ditimpa) | `assets/img/produk/hampers-imlek.jpeg` |

Jika nama produk di `index.html` kamu ganti, nama filenya boleh tetap atau ikut diganti (ubah juga `src` dan `href`-nya).

## Data lain yang perlu disesuaikan di index.html
Nomor WhatsApp `6281234567890`, alamat, jam buka, email, kode iframe Google Maps, dan `SCRIPT_URL`.

## Google Sheets
Tempel isi `apps-script.gs` ke Extensions > Apps Script pada spreadsheet baru, jalankan `initialSetup` sekali, lalu Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone). Tempel URL `/exec` ke `SCRIPT_URL`.

## GitHub Pages
Unggah isi folder ini ke repositori publik, lalu Settings > Pages > Deploy from a branch > main / (root).
