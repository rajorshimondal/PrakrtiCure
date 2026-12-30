// ============================================================================
// SECTION: MOBILE NAVIGATION
// ============================================================================
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  const setNavigationOpen = (isOpen) => {
    navigation.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  };

  menuButton.addEventListener('click', () => {
    setNavigationOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setNavigationOpen(false));
  });
}

// ============================================================================
// SECTION: NEWSLETTER FORM
// Connect this to your email service when the website is ready to launch.
// ============================================================================
const newsletterForm = document.querySelector('.newsletter-form');
const formMessage = document.querySelector('.form-message');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (formMessage) {
      formMessage.textContent = 'Thanks for your interest! Newsletter signup is not connected yet.';
    }

    newsletterForm.reset();
  });
}

// ============================================================================
// SECTION: HERO SLIDESHOW
// ============================================================================
const slides = Array.from(document.querySelectorAll('.slides'));
const nextButton = document.querySelector('.next');
const previousButton = document.querySelector('.prev');
let currentSlide = 0;

function showSlide() {
  if (slides.length === 0) return;

  slides.forEach((slide, index) => {
    const distance = index - currentSlide;
    const absoluteDistance = Math.abs(distance);
    const offset = distance * 160;
    const scale = Math.max(0.4, 1 - absoluteDistance * 0.2);
    const rotation = distance > 0 ? -1 : 1;

    slide.style.left = '50%';
    slide.style.top = '50%';
    slide.style.zIndex = String(slides.length - absoluteDistance);
    slide.style.opacity = absoluteDistance > 2 ? '0' : '1';
    slide.style.filter = distance === 0 ? 'none' : 'brightness(70%)';
    slide.style.transition = 'transform 400ms ease, filter 400ms ease, opacity 400ms ease';
    slide.style.transform = distance === 0
      ? 'translate(-50%, -50%) scale(1)'
      : `translate(-50%, -50%) translateX(${offset}px) scale(${scale}) perspective(20px) rotateY(${rotation}deg)`;
  });

  if (previousButton) previousButton.disabled = currentSlide === 0;
  if (nextButton) nextButton.disabled = currentSlide === slides.length - 1;
}

previousButton?.addEventListener('click', () => {
  if (currentSlide > 0) {
    currentSlide -= 1;
    showSlide();
  }
});

nextButton?.addEventListener('click', () => {
  if (currentSlide < slides.length - 1) {
    currentSlide += 1;
    showSlide();
  }
});

showSlide();

// vision page
const btn = document.getElementById('hoverBtn');

  btn.addEventListener('mouseenter', () => {
    btn.style.backgroundColor = 'var(--green)';
    btn.style.color = 'white';
    btn.textContent = 'Click to Explore';
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.backgroundColor = '';
    btn.style.color = '';
    btn.textContent = 'Explore Our Products';
  });

const img = document.querySelectorAll('img');
img.forEach((image) => {
  image.addEventListener('mouseenter', () => {
    image.style.transform = 'scale(1.05)';
    image.style.transition = 'transform 0.3s ease';
  });
});

img.forEach((image) => {
  image.addEventListener('mouseleave', () => {
    image.style.transform = 'scale(1)';
    image.style.transition = 'transform 0.3s ease';
  });
});