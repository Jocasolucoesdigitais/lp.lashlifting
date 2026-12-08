for (const track of document.querySelectorAll('.marquee-track, .topic-grid, .step-list, .testimonial-scroller')) {
  const frame = document.createElement('div');
  frame.className = 'carousel-frame';
  const viewport = document.createElement('div');
  viewport.className = 'carousel-viewport';
  viewport.tabIndex = 0;
  viewport.setAttribute('aria-label', track.getAttribute('aria-label'));
  const belt = document.createElement('div');
  belt.className = 'carousel-belt';
  track.before(frame);
  frame.append(viewport);
  viewport.append(belt);
  belt.append(track);
  track.removeAttribute('tabindex');
  track.querySelectorAll('.reveal').forEach(card => card.classList.remove('reveal'));
  const duplicate = track.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  duplicate.removeAttribute('aria-label');
  belt.append(duplicate);

}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
}

const questions = document.querySelectorAll('.faq details');
for (const question of questions) {
  question.addEventListener('toggle', () => {
    if (!question.open) return;
    for (const other of questions) {
      if (other !== question) other.open = false;
    }
  });
}
