/* Transições espaciais — GSAP, com fallback nativo. */
(() => {
  'use strict';
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tween(duration, draw) {
    return new Promise(resolve => {
      if (reduced()) { draw(1); resolve(); return; }
      const state = { p: 0 };
      if (window.gsap) {
        gsap.to(state, {p:1, duration:duration/1000, ease:'none', onUpdate:()=>draw(state.p), onComplete:resolve});
      } else {
        const start = performance.now();
        const step = now => { const p = Math.min(1,(now-start)/duration); draw(p); if(p<1) requestAnimationFrame(step); else resolve(); };
        requestAnimationFrame(step);
      }
    });
  }
  function layer() {
    const el = document.createElement('canvas');
    el.className = 'sofia-transition-layer'; el.setAttribute('aria-hidden','true');
    document.body.append(el); return el;
  }
  let locks = 0;
  function lock() { locks++; document.body.classList.add('sofia-transition-active'); }
  function unlock() { if (--locks <= 0) { locks=0; document.body.classList.remove('sofia-transition-active'); } }
  const frame = () => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  async function star(change) {
    const el=layer(), ctx=el.getContext('2d'); lock();
    function draw(p) {
      const w=el.width=innerWidth,h=el.height=innerHeight;
      const r=Math.hypot(w,h)*1.65*(1-Math.pow(1-p,2));
      ctx.fillStyle='#160b30'; ctx.beginPath();
      for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2, rr=i%2?r*.48:r; const x=w/2+Math.cos(a)*rr,y=h/2+Math.sin(a)*rr; i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
      ctx.closePath();ctx.fill();
      if(p>.96){ctx.fillRect(0,0,w,h);}
    }
    try { await tween(2000,draw); change(); await frame(); await tween(1100,p=>el.style.opacity=1-p); } finally {el.remove();unlock();}
  }
  // Popup de minigame: GSAP anima a câmera, sem mosaico nem tela de cobertura.
  async function minigame(scene, change) {
    const camera = scene.cameras.main;
    const zoom = camera.zoom;
    lock();
    try {
      if (window.gsap && !reduced()) {
        await new Promise(resolve => {
          gsap.to(camera, {alpha: 0, zoom: zoom * 0.94, duration: 0.65,
            ease: 'power2.inOut', onComplete: resolve});
        });
      }
      change();
      await frame();
    } finally {
      camera.alpha = 1;
      camera.zoom = zoom;
      unlock();
    }
  }
  function fade(el,from,to,duration){el.style.opacity=from;return tween(duration,p=>{el.style.opacity=from+(to-from)*(p*p*(3-2*p));});}
  async function comet(panel, closing=false){
    lock(); const comet=document.createElement('div'); comet.className='sofia-comet-sweep';
    const host=document.createElement('div'); host.className='sofia-comet-host'; host.append(comet); document.body.append(host);
    try { await tween(1500,p=>{const q=p*p*(3-2*p), v=closing?q:1-q; panel.style.clipPath=`inset(0 0 0 ${v*100}%)`; comet.style.left=`${v*100}%`; comet.style.opacity=Math.sin(Math.PI*p);}); }
    finally {host.remove(); if(!closing)panel.style.clipPath=''; unlock();}
  }
  async function panel(el, closing=false){
    lock(); try {await tween(1450,p=>{const q=p*p*(3-2*p), v=closing?1-q:q; el.style.opacity=v; el.style.transform=`translateX(${(1-v)*-24}px)`;});} finally {unlock();}
  }
  // Íris circular: fecha sobre a casa e revela o zoológico.
  async function zoo(change) {
    if (reduced()) { change(); return; }
    const el = layer(), ctx = el.getContext('2d');
    lock();
    function draw(open) {
      const w = el.width = innerWidth, h = el.height = innerHeight;
      const radius = Math.hypot(w, h) / 2 + 2;
      const q = open * open * (3 - 2 * open);
      ctx.fillStyle = '#352047';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, radius * q, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    try {
      draw(1);
      await tween(850, p => draw(1 - p));
      change();
      await frame();
      await tween(850, draw);
    } finally { el.remove(); unlock(); }
  }
  window.SofiaTransitions={star,minigame,fade,comet,panel,zoo,lock,unlock,get busy(){return locks>0;}};
})();
