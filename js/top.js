// トップ専用：スクロールに合わせて夜を朝にする・現れる動き・ヘッダーの色
(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const header = document.querySelector('.header');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;
  const update = () => {
    ticking = false;
    const range = hero.offsetHeight - innerHeight;
    const p = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
    if (!still) root.style.setProperty('--p', p.toFixed(3));
    hero.classList.toggle('is-dawn-copy', p > 0.66 && !still);
    header.classList.toggle('is-dawn', p > 0.74 && !still);
    header.classList.toggle('is-day', scrollY > hero.offsetHeight - 300);
  };
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  update();

  if (still || !('IntersectionObserver' in window)) return;
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.work__stage, .work__body, .worry li, .skills li, .flow li, .policy__list li, .about, .title, .vhead').forEach((el) => {
    const i = [...el.parentNode.children].indexOf(el);
    el.style.setProperty('--d', `${el.tagName === 'LI' ? Math.min(i, 5) * 0.08 : 0}s`);
    el.classList.add('rise');
    seen.observe(el);
  });
})();
