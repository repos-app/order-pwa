// Preserve the existing page-view analytics contract; marketing is usable without JS.
try {
  fetch('https://izakanpai-api.izakanpai.workers.dev/analytics/pageview', {
    method:'POST',mode:'cors',credentials:'omit',keepalive:true,
    headers:{'content-type':'application/json'},
    body:JSON.stringify({host:location.hostname,path:location.pathname})
  }).catch(()=>{});
} catch {}

// Motion is progressive enhancement: content is visible without JavaScript.
if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('header');
  let frame = 0;
  function updateProgress() {
    frame = 0;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
    header?.style.setProperty('--reading-progress', String(progress));
  }
  function scheduleProgress() {
    if (!frame) frame = window.requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', scheduleProgress, {passive:true});
  window.addEventListener('resize', scheduleProgress, {passive:true});
  updateProgress();
  if ('IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.section-head, .vision-copy, .feature-copy, .feature .screen, .three .card, .four .card, .gallery figure, .plan, .end .wrap');
    const animations = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (motion.matches || typeof entry.target.animate !== 'function') continue;
        const animation = entry.target.animate(
          [{opacity:.25, transform:'translateY(20px)'},{opacity:1, transform:'translateY(0)'}],
          {duration:650, easing:'cubic-bezier(.16,1,.3,1)'}
        );
        animations.add(animation);
        animation.finished.catch(()=>{}).finally(()=>animations.delete(animation));
      }
    }, {threshold:.08});
    targets.forEach(target => observer.observe(target));
    motion.addEventListener?.('change', event => {
      if (event.matches) for (const animation of animations) animation.cancel();
    });
  }
}
