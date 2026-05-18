/* ============================================================
   animations.js — AOS Init & Custom Animation Triggers
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- AOS (Animate on Scroll) ---- */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'cubic-bezier(0.4,0,0.2,1)',
      once: true,
      offset: 60,
      delay: 0,
    });
  }

  /* ---- Typing animation for hero username ---- */
  (function typewriter() {
    const el = document.getElementById('typing-text');
    if (!el) return;
    const text = el.dataset.text || '@paneri_sarees_porbandar';
    el.textContent = '';
    let i = 0;
    const cursor = document.createElement('span');
    cursor.style.cssText = 'border-right:2px solid var(--accent);margin-left:2px;animation:blink 0.7s step-end infinite;';
    el.after(cursor);

    const style = document.createElement('style');
    style.textContent = '@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}';
    document.head.appendChild(style);

    function type() {
      if (i < text.length) {
        el.textContent += text[i++];
        setTimeout(type, 70 + Math.random() * 40);
      } else {
        setTimeout(() => { cursor.style.display = 'none'; }, 1500);
      }
    }
    setTimeout(type, 1200);
  })();

  /* ---- Hero card floating animation ---- */
  const card = document.querySelector('.hero-profile-card');
  if (card) {
    let t = 0;
    (function floatCard() {
      t += 0.012;
      card.style.transform = `translateY(${Math.sin(t) * 8}px)`;
      requestAnimationFrame(floatCard);
    })();
  }

  /* ---- Story circles rotation ---- */
  document.querySelectorAll('.story-circle').forEach((circle, i) => {
    circle.style.animationDelay = (i * 0.15) + 's';
    circle.style.animation = 'floatY 3s ease-in-out infinite';
    circle.style.animationDelay = (i * 0.3) + 's';
  });

});
