// Mengambil elemen tombol menu dan daftar menu mobile berdasarkan ID
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

// 1. Buka / tutup menu mobile saat tombol diklik
menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

// 2. Tutup menu mobile otomatis saat salah satu link menu diklik
const mobileLinks = mobileMenu.querySelectorAll("a");
mobileLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.classList.add("hidden");
  });
});

// =========================================================
// Tulis kode JavaScript tambahan kamu di bawah baris ini
// =========================================================

// 3. Isi tahun di footer otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// 4. Efek teks mengetik di bagian hero
const typingEl = document.getElementById("typing");
const kata = ["Software Developer", "Robotics & IoT Enthusiast", "UI/UX Learner"];
let idxKata = 0;
let idxHuruf = 0;
let menghapus = false;

function ketik() {
  const teks = kata[idxKata];
  typingEl.textContent = teks.substring(0, idxHuruf);

  if (!menghapus && idxHuruf < teks.length) {
    idxHuruf++;
    setTimeout(ketik, 80);
  } else if (!menghapus) {
    menghapus = true;
    setTimeout(ketik, 1500); // jeda setelah kata selesai diketik
  } else if (idxHuruf > 0) {
    idxHuruf--;
    setTimeout(ketik, 40);
  } else {
    menghapus = false;
    idxKata = (idxKata + 1) % kata.length;
    setTimeout(ketik, 300);
  }
}
ketik();

// 5. Animasi muncul saat di-scroll (elemen dengan class "reveal")
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target); // cukup sekali
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach(function (el) {
  revealObserver.observe(el);
});

// 6. Menu navbar aktif mengikuti bagian yang sedang dilihat
const sections = document.querySelectorAll("main section[id], footer[id]");
const navLinks = document.querySelectorAll("header nav a.nav-link");

const navObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach(function (sec) {
  navObserver.observe(sec);
});

// 7. Tombol kembali ke atas: muncul setelah scroll cukup jauh
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", function () {
  const tampil = window.scrollY > 400;
  toTop.classList.toggle("hidden", !tampil);
  toTop.classList.toggle("flex", tampil);
});
