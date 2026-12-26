// ===== EDIT STRUKTUR DI SINI =====
// Lebih dari 1 orang: ["Nama Satu", "Nama Dua"]
// Belum ada: biarkan []
const PENGURUS = [
  { jabatan: "Ketua", nama: ["Viorel Fathan Damariski.\nIlmu Hukum"] },
  { jabatan: "Wakil Ketua", nama: ["Lutfi Hakim.\nHubungan Internasiona"l] },
  { jabatan: "Sekretaris", nama: [] },
  { jabatan: "Bendahara", nama: [] },
];

const DEPARTEMEN = [
  { nama: "Departemen PSDM", kepala: "", anggota: [] },
  { nama: "Departemen HUBEKS", kepala: "", anggota: [] },
  { nama: "Departemen ADVOKESMA", kepala: "", anggota: [] },
  { nama: "Departemen KOMINFO", kepala: "", anggota: [] },
];

// Alamat sekretariat (kosongkan "" kalau tidak ingin ditampilkan)
const SEKRETARIAT = "";
// ===== BATAS EDIT, bawah ini jangan diubah =====

(function () {
  const kotak = buat("div", "", "struktur");
  const inti = buat("div", "", "inti");
  PENGURUS.forEach(p => {
    inti.append(tambah(buat("div", "", "jabatan"), buat("small", p.jabatan),
      buat("strong", p.nama.length ? p.nama.join(", ") : "Belum diisi")));
  });
  const dept = buat("div", "", "daftar-dept");
  DEPARTEMEN.forEach(d => {
    const isi = tambah(buat("div", "", "dept"), buat("h4", d.nama),
      buat("p", "Kepala: " + (d.kepala || "Belum diisi")));
    if (d.anggota.length) {
      const ul = buat("ul");
      d.anggota.forEach(a => ul.append(buat("li", a)));
      isi.append(buat("p", "Anggota:"), ul);
    }
    dept.append(isi);
  });
  tambah(kotak, buat("h3", "Struktur Organisasi"), inti, dept);
  if (SEKRETARIAT) kotak.append(buat("p", "Sekretariat: " + SEKRETARIAT, "sekre"));
  document.getElementById("isi-tentang").append(kotak);
})();
