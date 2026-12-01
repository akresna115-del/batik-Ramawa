document.addEventListener("DOMContentLoaded", function () {
  // Ambil semua teks judul & kartu produk yang mau dimunculkan satu per satu
  var elemenMuncul = document.querySelectorAll(
    ".hero-text, .hero-img, .section-title, .section-sub, .page-title, .card"
  );

  // Pasang class awal & jeda berurutan biar munculnya satu-satu (tidak barengan)
  for (var i = 0; i < elemenMuncul.length; i++) {
    elemenMuncul[i].classList.add("reveal-item");
    elemenMuncul[i].style.transitionDelay = (i % 4) * 0.12 + "s";
  }

  // Fungsi mengecek posisi elemen terhadap layar saat di-scroll
  function cekScroll() {
    var tinggiLayar = window.innerHeight;

    for (var i = 0; i < elemenMuncul.length; i++) {
      var posisiAtas = elemenMuncul[i].getBoundingClientRect().top;

      if (posisiAtas < tinggiLayar - 60) {
        elemenMuncul[i].classList.add("is-visible");
      }
    }
  }

  // Jalankan saat halaman pertama dibuka & setiap kali user melakukan scroll
  cekScroll();
  window.addEventListener("scroll", cekScroll);
});