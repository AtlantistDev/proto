/* ═════════════════════════════════════
   Marquee Ticker
   ═════════════════════════════════════ */

export function initMarquee() {
  const track = document.querySelector('.marquee-track');
  if (!track) return;

  // Clone content for seamless loop
  const content = track.innerHTML;
  track.innerHTML = content + content;
}
