document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.getElementById("nevada-carrusel");
  const track = document.getElementById("carrusel-track");
  const slides = document.querySelectorAll(".carrusel-slide");
  const dots = document.querySelectorAll(".carrusel-dots .dot");
  const prevBtn = document.getElementById("carrusel-prev");
  const nextBtn = document.getElementById("carrusel-next");
  const progressBar = document.getElementById("carrusel-progress-bar");

  if (!wrapper || !track || slides.length === 0) return;

  const AUTOPLAY_DELAY = 5000;
  let currentIndex = 0;
  let autoplayTimer = null;
  let startX = 0;
  let isDragging = false;

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });

    restartProgressBar();
  }

  function restartProgressBar() {
    if (!progressBar) return;
    progressBar.style.transition = "none";
    progressBar.style.width = "0%";
    void progressBar.offsetWidth;
    progressBar.style.transition = `width ${AUTOPLAY_DELAY}ms linear`;
    progressBar.style.width = "100%";
  }

  function startAutoplay() {
    stopAutoplay();
    restartProgressBar();
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    if (progressBar) {
      progressBar.style.transition = "none";
      progressBar.style.width = "0%";
    }
  }

  prevBtn?.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
    startAutoplay();
  });

  nextBtn?.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
    startAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.slide));
      startAutoplay();
    });
  });

  // Soporte táctil y arrastre con mouse
  wrapper.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    startX = e.clientX;
    isDragging = true;
    stopAutoplay();
  });

  wrapper.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 50) {
      goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
    }
    startAutoplay();
  });

  wrapper.addEventListener("mouseenter", stopAutoplay);
  wrapper.addEventListener("mouseleave", startAutoplay);

  goToSlide(0);
  startAutoplay();
});