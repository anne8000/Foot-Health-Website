// Shared site interactions. This file is included on every page.
document.addEventListener('DOMContentLoaded', () => {
  // Scroll reveal for elements marked with .fade-in.
  const faders = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && faders.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    faders.forEach(element => observer.observe(element));
  } else {
    faders.forEach(element => element.classList.add('visible'));
  }

  // Mark the current page in the shared navigation.
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const linkPage = link.getAttribute('href').split('#')[0];
    if (linkPage === currentPage) {
      link.setAttribute('aria-current', 'page');
    }
  });
});
