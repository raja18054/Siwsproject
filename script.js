// script.js - DOM-ready behaviors

document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenuButton?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Mobile enquire button opens modal
  const mobileEnquire = document.getElementById('mobile-enquire');

  // Modal functionality
  const enquireNowButton = document.getElementById('enquire-now-button');
  const modal = document.getElementById('enquiry-modal');
  const closeModalButton = document.getElementById('close-modal-button');
  const modalContent = modal?.querySelector('.modal-content');

  function openModal() {
    if (!modal) return;
    modal.classList.add('show');
    // slight delay for scale transform
    requestAnimationFrame(() => modalContent?.classList.remove('scale-95'));
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  function closeModal() {
    if (!modal) return;
    modalContent?.classList.add('scale-95');
    // wait for transform to finish a bit
    setTimeout(() => {
      modal.classList.remove('show');
      document.body.style.overflow = '';
    }, 180);
  }

  enquireNowButton?.addEventListener('click', openModal);
  mobileEnquire?.addEventListener('click', () => {
    // Ensure mobile menu is closed
    mobileMenu.classList.add('hidden');
    openModal();
  });

  closeModalButton?.addEventListener('click', closeModal);

  // Close when clicking outside content
  modal?.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  // Close on ESC
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  // Carousel
  let currentSlide = 0;
  const slides = Array.from(document.querySelectorAll('.carousel-item'));
  const dots = Array.from(document.querySelectorAll('.carousel-dot'));
  const totalSlides = slides.length || 1;
  let carouselInterval = null;
  const intervalMs = 5000;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % totalSlides);
  }

  // Attach dot events
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      // reset timer
      if (carouselInterval) {
        clearInterval(carouselInterval);
        carouselInterval = setInterval(nextSlide, intervalMs);
      }
    });
  });

  // Start carousel
  if (slides.length) {
    showSlide(0);
    carouselInterval = setInterval(nextSlide, intervalMs);
  }

  // Accessibility: Pause ticker animation on hover or focus
  const ticker = document.querySelector('.announcement-ticker');
  if (ticker) {
    ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
    ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
    ticker.addEventListener('focusin', () => ticker.style.animationPlayState = 'paused');
    ticker.addEventListener('focusout', () => ticker.style.animationPlayState = 'running');
  }

  // Small enhancement: reduce motion preference
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mediaQuery && mediaQuery.matches) {
    if (ticker) ticker.style.animation = 'none';
    if (carouselInterval) {
      clearInterval(carouselInterval);
      carouselInterval = null;
    }
  }
});
