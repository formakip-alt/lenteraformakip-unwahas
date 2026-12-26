// Menyusun halaman dari file di folder data/. Tidak perlu diedit.
function buat(tag, teks, kelas) {
  const el = document.createElement(tag);
  if (teks) el.textContent = teks;
  if (kelas) el.className = kelas;
  return el;
}
function tambah(induk, ...anak) { induk.append(...anak); return induk; }
function tautan(teks, url, kelas) {
  const a = buat("a", teks, kelas);
  a.href = url; a.target = "_blank"; a.rel = "noopener";
  return a;
}
function bagian(id, judul, sub, isi) {
  tambah(document.getElementById(id), buat("h2", judul), buat("p", sub, "sub"), isi);
}

const vm = buat("div", "", "grid");
const misi = buat("ol");
TENTANG.misi.forEach(m => misi.append(buat("li", m)));
tambah(vm, tambah(buat("div", "", "kartu"), buat("h3", "Visi"), buat("p", TENTANG.visi)),
           tambah(buat("div", "", "kartu"), buat("h3", "Misi"), misi));
bagian("isi-tentang", "Tentang Kami", TENTANG.pengantar, vm);

const agenda = buat("div", "", "grid");
KEGIATAN.forEach(k => {
  const kartu = tambah(buat("article", "", "kartu"), buat("time", k.tanggal), buat("h3", k.judul), buat("p", k.keterangan));
  if (k.link) kartu.append(tautan("Lihat selengkapnya", k.link, "lanjut"));
  agenda.append(kartu);
});
bagian("isi-kegiatan", "Informasi Kegiatan", "Agenda dan kegiatan terbaru Formakip.", agenda);

function daftarLink(data) {
  const grid = buat("div", "", "grid");
  data.forEach(d => grid.append(tambah(tautan("", d.link, "kartu klik"), buat("h3", d.judul), buat("p", d.keterangan), buat("span", d.tombol, "btn"))));
  return grid;
}
bagian("isi-laporan", "Kanal Laporan", "Pilih cara yang paling nyaman untuk menyampaikan laporan atau pertanyaan.", daftarLink(LAPORAN));
bagian("isi-transparansi", "Transparansi Formakip", "Dokumen organisasi untuk anggota.", daftarLink(TRANSPARANSI));

// Menandai menu bagian yang sedang dibaca
const pengamat = new IntersectionObserver(daftar => daftar.forEach(e => {
  const a = document.querySelector('.menu a[href="#' + e.target.id + '"]');
  a.classList.toggle("aktif", e.isIntersecting);
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section").forEach(s => pengamat.observe(s));
// Tentang Kami sebagai jendela mengambang
const jendela = document.getElementById("tentang");
pengamat.unobserve(jendela);
const tutup = buat("button", "×", "tutup");
tutup.setAttribute("aria-label", "Tutup");
document.getElementById("isi-tentang").prepend(tutup);
function aturJendela(buka) {
  jendela.classList.toggle("buka", buka);
  document.body.style.overflow = buka ? "hidden" : "";
  if (buka) tutup.focus({ preventScroll: true });
}
document.querySelector('.menu a[href="#tentang"]').addEventListener("click", e => {
  e.preventDefault();
  aturJendela(true);
});
tutup.addEventListener("click", () => aturJendela(false));
jendela.addEventListener("click", e => { if (e.target === jendela) aturJendela(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") aturJendela(false); });
// Kanal Laporan sebagai jendela mengambang
const jendelaLapor = document.getElementById("laporan");
pengamat.unobserve(jendelaLapor);
const tutupLapor = buat("button", "×", "tutup");
tutupLapor.setAttribute("aria-label", "Tutup");
document.getElementById("isi-laporan").prepend(tutupLapor);
function aturLapor(buka) {
  jendelaLapor.classList.toggle("buka", buka);
  document.body.style.overflow = buka ? "hidden" : "";
  if (buka) tutupLapor.focus({ preventScroll: true });
}
document.querySelectorAll('a[href="#laporan"]').forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  aturLapor(true);
}));
tutupLapor.addEventListener("click", () => aturLapor(false));
jendelaLapor.addEventListener("click", e => { if (e.target === jendelaLapor) aturLapor(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") aturLapor(false); });
// Animasi halus saat digulir
window.addEventListener("load", () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const muncul = new IntersectionObserver(daftar => daftar.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.style.opacity = "";
    e.target.animate(
      [{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "none" }],
      { duration: 700, easing: "ease-out" }
    );
    muncul.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll("section:not(#tentang):not(#laporan) :is(h2, .sub, .kartu)").forEach(el => {
    el.style.opacity = "0";
    muncul.observe(el);
  });
});
// Tanda saat layar diklik
document.addEventListener("pointerdown", e => {
  const riak = document.createElement("span");
  riak.style.cssText = "position:fixed;z-index:99;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;border:3px solid #e5a93a;background:rgba(229,169,58,.25);pointer-events:none";
  riak.style.left = e.clientX + "px";
  riak.style.top = e.clientY + "px";
  document.body.appendChild(riak);
  riak.animate(
    [{ transform: "scale(.3)", opacity: 1 }, { transform: "scale(1.6)", opacity: 0 }],
    { duration: 500, easing: "ease-out" }
  ).onfinish = () => riak.remove();
});
// Kartu miring mengikuti mouse
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  document.addEventListener("pointermove", e => {
    const kartu = e.target.closest(".kartu");
    document.querySelectorAll(".kartu").forEach(k => { if (k !== kartu) k.style.transform = ""; });
    if (!kartu) return;
    const r = kartu.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    kartu.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
}
