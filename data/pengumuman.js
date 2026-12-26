// ===== EDIT PENGUMUMAN DI SINI =====
const PENGUMUMAN = [
  {
    tanggal: "Desember 2026 - Januari 2027",
    judul: "Proses Seleksi",
    keterangan: "Silahkan Klik Kegiatan untuk melakukan pendaftaran dan melihat panduan",
    link: ""
  },
];
// ===== BATAS EDIT, bawah ini jangan diubah =====

if (PENGUMUMAN.length) {
  const bagianBaru = buat("section");
  bagianBaru.id = "pengumuman";
  bagianBaru.style.background = "#fdf6e6";
  const isi = buat("div", "", "wrap");
  const daftar = buat("div", "", "grid");
  PENGUMUMAN.forEach(p => {
    const kartu = tambah(buat("article", "", "kartu"), buat("time", p.tanggal), buat("h3", p.judul), buat("p", p.keterangan));
    kartu.style.borderTopColor = "#e5a93a";
    if (p.link) kartu.append(tautan("Lihat selengkapnya", p.link, "lanjut"));
    daftar.append(kartu);
  });
  tambah(isi, buat("h2", "Pengumuman"), buat("p", "Informasi penting untuk anggota.", "sub"), daftar);
  bagianBaru.append(isi);
  document.getElementById("kegiatan").before(bagianBaru);

  const menu = buat("a", "Pengumuman");
  menu.href = "#pengumuman";
  document.querySelector('.menu a[href="#kegiatan"]').before(menu);
}
