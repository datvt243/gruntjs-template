// Previous/next buttons for the scroll-snap carousel. Swiping and scrolling work without this.
export function initCarousels() {
  for (const root of document.querySelectorAll('[data-carousel]')) {
    const track = root.querySelector('.carousel-track');
    const prev = root.querySelector('[data-carousel-prev]');
    const next = root.querySelector('[data-carousel-next]');

    const step = () => {
      const slide = track.querySelector('.carousel-slide');
      return slide.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    };

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= max - 1;
    };

    prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
    next.addEventListener('click', () => track.scrollBy({ left: step() }));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
}
