/* =====================================================
   SKRIP PORTOFOLIO MAP
   Mengatur animasi sampul/halaman yang terbuka ke bawah.
   Umumnya tidak perlu diubah.
   ===================================================== */
(function () {
  'use strict';

  var DURASI = 800; // milidetik; samakan dengan --durasi di css/gaya.css
  var panggung = document.getElementById('panggung');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var lapis = {};
  document.querySelectorAll('.lapis').forEach(function (el) { lapis[el.id] = el; });

  var sekarang = 'cover'; // lapisan yang sedang tampil di depan
  var sibuk = false;

  function tandaiTab(id) {
    tabs.forEach(function (t) {
      var cocok = t.dataset.tuju === id;
      t.classList.toggle('aktif', cocok);
      t.setAttribute('aria-selected', cocok ? 'true' : 'false');
    });
  }

  // Memasang atau melepas kelas tanpa animasi
  function tanpaAnimasi(el, fungsi) {
    el.classList.add('diam');
    fungsi();
    void el.offsetHeight; // paksa peramban menerapkan perubahan
    el.classList.remove('diam');
  }

  function pindah(id) {
    if (sibuk || id === sekarang || !lapis[id]) return;
    sibuk = true;

    var ke = lapis[id];
    var dari = lapis[sekarang];
    var keSampul = id === 'cover';

    tandaiTab(keSampul ? null : id);
    panggung.classList.toggle('terbuka', !keSampul);

    if (keSampul) {
      // Sampul menutup kembali: terlipat naik menutupi halaman
      ke.style.zIndex = 3;
      dari.style.zIndex = 2;
      ke.classList.add('aktif');
      setTimeout(function () {
        tanpaAnimasi(dari, function () { dari.classList.remove('aktif'); });
      }, DURASI);
    } else {
      // Halaman tujuan sudah siap di bawah, lapisan depan terbuka ke bawah
      ke.scrollTop = 0;
      ke.style.zIndex = 1;
      tanpaAnimasi(ke, function () { ke.classList.add('aktif'); });
      ke.classList.add('muncul'); // kertas naik pelan saat terungkap
      setTimeout(function () { ke.classList.remove('muncul'); }, DURASI);
      dari.style.zIndex = 2;
      dari.classList.remove('aktif');
    }

    sekarang = id;
    history.replaceState(null, '', keSampul ? location.pathname : '#' + id);
    setTimeout(function () { sibuk = false; }, DURASI);
  }

  // Semua elemen dengan data-tuju (tab dan tombol) membuka bagian terkait
  document.querySelectorAll('[data-tuju]').forEach(function (el) {
    el.addEventListener('click', function () { pindah(el.dataset.tuju); });
  });
  document.getElementById('tombolSampul').addEventListener('click', function () { pindah('cover'); });

  // Galeri karya: tampilkan gambar besar
  var jendela = new bootstrap.Modal(document.getElementById('jendelaKarya'));
  document.querySelectorAll('.karya').forEach(function (tombol) {
    tombol.addEventListener('click', function () {
      var gambar = document.getElementById('gambarBesar');
      gambar.src = tombol.dataset.gambar;
      gambar.alt = tombol.dataset.judul;
      document.getElementById('keteranganBesar').textContent = tombol.dataset.judul;
      jendela.show();
    });
  });

  // FITUR 1: penyaring karya berdasarkan kategori
  var tombolFilter = document.querySelectorAll('[data-filter]');
  var itemKarya = document.querySelectorAll('.item-karya');
  tombolFilter.forEach(function (tombol) {
    tombol.addEventListener('click', function () {
      var pilihan = tombol.dataset.filter;
      tombolFilter.forEach(function (t) {
        var sama = t === tombol;
        t.classList.toggle('btn-dark', sama);
        t.classList.toggle('btn-outline-dark', !sama);
      });
      itemKarya.forEach(function (item) {
        var tampil = pilihan === 'semua' || item.dataset.kategori === pilihan;
        item.classList.toggle('sembunyi', !tampil);
      });
    });
  });

  // FITUR 2: salin alamat email ke papan klip dengan pemberitahuan
  var toast = new bootstrap.Toast(document.getElementById('toastSalin'));
  document.getElementById('salinEmail').addEventListener('click', function () {
    var teks = document.getElementById('alamatEmail').textContent.trim();
    var selesai = function () { toast.show(); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(teks).then(selesai);
    } else {
      var area = document.createElement('textarea');
      area.value = teks; document.body.appendChild(area); area.select();
      document.execCommand('copy'); document.body.removeChild(area); selesai();
    }
  });

  // Menyesuaikan ukuran judul raksasa agar selalu muat penuh di lebar layar
  var judul = document.querySelector('.raksasa');
  var kepala = document.querySelector('.kepala');
  function pasKanJudul() {
    panggung.style.setProperty('--judul', '100px');
    var lebarJudul = judul.offsetWidth;
    var ukuran = 100 * (kepala.clientWidth * 0.99) / lebarJudul;
    panggung.style.setProperty('--judul', Math.min(ukuran, 220).toFixed(1) + 'px');
  }
  pasKanJudul();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pasKanJudul);
  window.addEventListener('resize', pasKanJudul);

  // Tautan langsung (misalnya index.html#karya) membuka bagian itu tanpa animasi
  var awal = location.hash.replace('#', '');
  if (awal && awal !== 'cover' && lapis[awal]) {
    tanpaAnimasi(lapis.cover, function () { lapis.cover.classList.remove('aktif'); });
    tanpaAnimasi(lapis[awal], function () { lapis[awal].classList.add('aktif'); });
    panggung.classList.add('terbuka');
    tandaiTab(awal);
    sekarang = awal;
  }
})();
