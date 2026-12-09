# Portofolio Map Biru

Website portofolio pribadi bertema **map folder interaktif** untuk kreator konten dan pengelola media sosial. Setiap tab membuka halaman dengan animasi sampul yang terlipat ke bawah.

**Demo langsung:** https://USERNAME.github.io/NAMA-REPOSITORI/ *(ganti setelah deploy)*

## Teknologi
- HTML5
- CSS3 (transisi, keyframes, transformasi 3D, desain responsif)
- JavaScript (tanpa framework)
- Bootstrap 5.3 (grid, tombol, badge, modal, toast) melalui CDN

## Fitur
- Animasi buka-tutup map berbasis CSS 3D dan JavaScript
- Penyaring karya berdasarkan kategori
- Galeri karya dengan tampilan besar (modal Bootstrap)
- Tombol salin email dengan pemberitahuan (toast Bootstrap)
- Responsif untuk laptop, tablet, dan telepon genggam

## Struktur Proyek
```
index.html          struktur halaman dan seluruh isi
css/gaya.css        tampilan dan animasi
js/skrip.js         interaksi
assets/img/         foto profil dan gambar karya
```

## Cara Mengedit
- **Teks:** buka `index.html`, cari komentar `UBAH`, lalu ganti teks dalam kurung siku `[ ... ]`.
- **Foto dan karya:** taruh gambar di `assets/img/`, lalu ubah nama berkas pada `src` dan `data-gambar`.
- **Warna dan kecepatan animasi:** bagian `:root` di `css/gaya.css` (samakan `--durasi` dengan `DURASI` di `js/skrip.js`).

## Menerbitkan lewat GitHub Pages
1. Unggah seluruh isi folder ke repositori GitHub (`index.html` harus berada di akar).
2. Buka Settings, lalu Pages.
3. Pada Source pilih "Deploy from a branch", pilih cabang `main` dan folder `/ (root)`, lalu simpan.
4. Salin alamat situs yang muncul ke bagian "Demo langsung" di atas.
