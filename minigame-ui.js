/* Identidade comum dos minigames, em coordenadas lógicas 544 x 384. */
(() => {
  const W = 544, H = 384;
  // Mesmas cores do projeto (style.css) e dos minigames.
  const PAL = {
    noite: 0x100B2B, azul: 0x2D3A9F, roxo: 0x8E44AD, roxoEscuro: 0x4A2066,
    rosa: 0xFFB7B2, laranja: 0xFF8C00, branco: 0xFFFFFF, lilas: 0xC89BE0, creme: 0xF1DCA6
  };
  const reduced = () => !window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Texturas geradas uma única vez ---------------- */
  function canvasTexture(scene, key, w, h, draw) {
    if (scene.textures.exists(key)) return key;
    const tex = scene.textures.createCanvas(key, w, h);
    draw(tex.getContext(), w, h);
    tex.refresh();
    return key;
  }

  // Céu noturno do fundo do minigame: degradê roxo, brilho rosado embaixo e estrelas em pixel.
  function backgroundTexture(scene) {
    const S = 3, w = (W - 44) * S, h = (H - 44) * S;
    return canvasTexture(scene, 'sofia_mini_bg', w, h, (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#1d1045');
      g.addColorStop(0.5, '#3a1d6b');
      g.addColorStop(1, '#6a3497');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(w / 2, h * 1.15, 10, w / 2, h * 1.15, w * 0.6);
      glow.addColorStop(0, 'rgba(255,183,178,0.35)');
      glow.addColorStop(1, 'rgba(255,183,178,0)');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
      // Estrelas determinísticas (sempre no mesmo lugar).
      let seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const colors = ['#ffffff', '#ffb7b2', '#f1dca6', '#c89be0'];
      for (let i = 0; i < 120; i++) {
        const y = Math.pow(rnd(), 1.6) * h;           // mais estrelas no alto
        const x = rnd() * w;
        ctx.globalAlpha = 0.35 + rnd() * 0.55;
        ctx.fillStyle = colors[i % colors.length];
        const s = rnd() < 0.15 ? S * 2 : S;
        ctx.fillRect(Math.round(x / S) * S, Math.round(y / S) * S, s, s);
      }
      ctx.globalAlpha = 1;
      // Linhas horizontais suaves, como um céu em pixel art.
      ctx.fillStyle = 'rgba(255,255,255,0.025)';
      for (let y = 0; y < h; y += S * 6) ctx.fillRect(0, y, w, S);
    });
  }

  // Brilho de vidro para os painéis: claro no topo, escuro na base.
  function sheenTexture(scene) {
    return canvasTexture(scene, 'sofia_mini_sheen', 4, 64, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,255,255,0.16)');
      g.addColorStop(0.35, 'rgba(255,255,255,0.03)');
      g.addColorStop(0.7, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(16,11,43,0.30)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    });
  }

  /* ---------------- Decorações sincronizadas ---------------- */
  // Cada decoração acompanha o objeto "dono" (posição, transparência, visibilidade,
  // profundidade) e é destruída junto com ele, sem mexer na lógica dos minigames.
  function listOf(host) {
    return host.parentContainer ? host.parentContainer.list : host.scene.children.list;
  }
  function attach(scene, host, deco, { below = false, dx = 0, dy = 0, alpha = 1, hover = false } = {}) {
    deco._sofiaDeco = true;
    if (host.parentContainer) host.parentContainer.add(deco);
    const list = listOf(host);
    list.splice(list.indexOf(deco), 1);
    const at = list.indexOf(host);
    list.splice(below ? at : at + 1, 0, deco);
    if (!host.parentContainer) scene.children.queueDepthSort();
    const entry = { deco, dx, dy, alpha, hover };
    (host._sofiaDecos = host._sofiaDecos || []).push(entry);
    if (!host._sofiaTracked) {
      host._sofiaTracked = true;
      scene._sofiaHosts.push(host);
      host.once('destroy', () => {
        for (const e of host._sofiaDecos) if (e.deco.scene) e.deco.destroy();
        host._sofiaDecos = [];
      });
    }
    sync(host);
    return deco;
  }
  function sync(host) {
    const hovering = !!host._sofiaHover;
    for (const e of host._sofiaDecos || []) {
      const d = e.deco;
      if (!d.scene) continue;
      d.x = host.x + e.dx;
      d.y = host.y + e.dy;
      // Moldura: os retângulos originais ficam ocultos, mas a decoração aparece.
      d.visible = host._sofiaHidden ? true : host.visible;
      d.alpha = (host._sofiaHidden ? 1 : host.alpha) * e.alpha * (e.hover ? (hovering ? 1 : 0) : 1);
      if (d.depth !== host.depth) d.setDepth(host.depth);
    }
  }

  const isNavy = (c) => {
    const r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255;
    return b >= 0x50 && r <= 0x50 && g <= 0x55 && b > r + 0x30;
  };
  const centerOffset = (o, w, h) => ({ cx: (0.5 - o.originX) * w, cy: (0.5 - o.originY) * h });

  /* Moldura: borda em pixels com rebites, cantos em losango e céu estrelado. */
  function skinFrameOuter(scene, o) {
    o.setVisible(false);
    o._sofiaHidden = true;
    const g = scene.add.graphics();
    const x = 12, y = 12, w = W - 24, h = H - 24;
    g.fillStyle(PAL.noite, 1).fillRect(x, y, w, h);
    g.fillStyle(PAL.branco, 1).fillRect(x + 2, y + 2, w - 4, h - 4);
    g.fillStyle(PAL.azul, 1).fillRect(x + 4, y + 4, w - 8, h - 8);
    g.fillStyle(0x24316F, 1).fillRect(x + 4, y + h - 8, w - 8, 4);      // sombra interna da borda
    g.fillStyle(PAL.rosa, 1).fillRect(20, 20, W - 40, H - 40);
    g.fillStyle(PAL.noite, 1).fillRect(22, 22, W - 44, H - 44);
    // Rebites ao longo da faixa azul.
    g.fillStyle(PAL.lilas, 1);
    for (let px = 40; px < W - 34; px += 24) { g.fillRect(px, 16, 2, 2); g.fillRect(px, H - 18, 2, 2); }
    for (let py = 40; py < H - 34; py += 24) { g.fillRect(16, py, 2, 2); g.fillRect(W - 18, py, 2, 2); }
    // Losangos laranja nos cantos.
    for (const [cx, cy] of [[17, 17], [W - 17, 17], [17, H - 17], [W - 17, H - 17]]) {
      g.fillStyle(PAL.noite, 1).fillPoints([{ x: cx, y: cy - 9 }, { x: cx + 9, y: cy }, { x: cx, y: cy + 9 }, { x: cx - 9, y: cy }], true);
      g.fillStyle(PAL.laranja, 1).fillPoints([{ x: cx, y: cy - 7 }, { x: cx + 7, y: cy }, { x: cx, y: cy + 7 }, { x: cx - 7, y: cy }], true);
      g.fillStyle(0xFFD9A0, 1).fillRect(cx - 2, cy - 4, 2, 2);
    }
    attach(scene, o, g, { dx: -o.x, dy: -o.y });
  }

  function skinFrameInner(scene, o) {
    o.setVisible(false);
    o._sofiaHidden = true;
    const bg = scene.add.image(W / 2, H / 2, backgroundTexture(scene)).setDisplaySize(W - 44, H - 44);
    attach(scene, o, bg, { dx: W / 2 - o.x, dy: H / 2 - o.y });
    // Brilhos piscando atrás do conteúdo.
    const spots = [[52, 96], [494, 92], [70, 300], [480, 318], [150, 40], [400, 46], [36, 190], [510, 200], [272, 352], [210, 330]];
    spots.forEach(([sx, sy], i) => {
      const s = scene.add.graphics();
      const big = i % 3 === 0;
      s.fillStyle(i % 2 ? PAL.rosa : PAL.branco, 1);
      if (big) { s.fillRect(-1, -4, 2, 8); s.fillRect(-4, -1, 8, 2); s.fillRect(-1, -1, 2, 2); }
      else { s.fillRect(-1, -2, 2, 4); s.fillRect(-2, -1, 4, 2); }
      attach(scene, o, s, { dx: sx - o.x, dy: sy - o.y, alpha: 0.85 });
      s._sofiaTwinkle = { phase: i * 1.7, speed: 0.0012 + (i % 4) * 0.0004 };
    });
  }

  /* Painéis azuis: sombra deslocada, brilho de vidro, contorno interno e rebites rosa. */
  function skinPanel(scene, o) {
    const w = o.width, h = o.height;
    const { cx, cy } = centerOffset(o, w, h);
    const shadow = scene.add.rectangle(0, 0, w + 2, h + 2, 0x0A0620, 0.45);
    attach(scene, o, shadow, { below: true, dx: cx + 4, dy: cy + 5 });
    const sheen = scene.add.image(0, 0, sheenTexture(scene)).setDisplaySize(w - 4, h - 4);
    attach(scene, o, sheen, { dx: cx, dy: cy });
    const deco = scene.add.graphics();
    deco.lineStyle(1, PAL.branco, 0.14).strokeRect(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8);
    deco.fillStyle(PAL.rosa, 0.95);
    for (const [px, py] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      deco.fillRect(px * (w / 2 - 7) - 1.5, py * (h / 2 - 7) - 1.5, 3, 3);
    }
    attach(scene, o, deco, { dx: cx, dy: cy });
    if (o.input) {
      const glow = scene.add.graphics();
      glow.fillStyle(PAL.branco, 0.08).fillRect(-w / 2, -h / 2, w, h);
      glow.lineStyle(2, PAL.laranja, 1).strokeRect(-w / 2 - 1, -h / 2 - 1, w + 2, h + 2);
      attach(scene, o, glow, { dx: cx, dy: cy, hover: true });
      o.on('pointerover', () => { o._sofiaHover = true; });
      o.on('pointerout', () => { o._sofiaHover = false; });
      o.on('pointerdown', () => { o._sofiaHover = false; });
    }
  }

  /* Título: placa roxa com borda rosa e losangos laranja nas pontas. */
  function drawPlaque(g, w, h) {
    g.clear();
    g.fillStyle(0x0A0620, 0.45).fillRect(-w / 2 + 3, -h / 2 + 4, w, h);
    g.fillStyle(PAL.noite, 1).fillRect(-w / 2 - 2, -h / 2 - 2, w + 4, h + 4);
    g.fillStyle(PAL.rosa, 1).fillRect(-w / 2, -h / 2, w, h);
    g.fillStyle(PAL.roxoEscuro, 1).fillRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4);
    g.fillStyle(PAL.roxo, 1).fillRect(-w / 2 + 2, -h / 2 + 2, w - 4, 3);
    g.fillStyle(0x2E1240, 1).fillRect(-w / 2 + 2, h / 2 - 5, w - 4, 3);
    for (const side of [-1, 1]) {
      const x = side * (w / 2 + 1);
      g.fillStyle(PAL.noite, 1).fillPoints([{ x, y: -9 }, { x: x + 9, y: 0 }, { x, y: 9 }, { x: x - 9, y: 0 }], true);
      g.fillStyle(PAL.laranja, 1).fillPoints([{ x, y: -7 }, { x: x + 7, y: 0 }, { x, y: 7 }, { x: x - 7, y: 0 }], true);
      g.fillStyle(0xFFD9A0, 1).fillRect(x - 2, -4, 2, 2);
    }
  }
  function skinTitle(scene, o) {
    const g = scene.add.graphics();
    const size = () => ({ w: Math.ceil(o.displayWidth) + 40, h: Math.ceil(o.displayHeight) + 10 });
    let { w, h } = size();
    drawPlaque(g, w, h);
    const { cx, cy } = centerOffset(o, o.displayWidth, o.displayHeight);
    attach(scene, o, g, { below: true, dx: cx, dy: cy + 1 });
    o._sofiaPlaque = { g, w, h, size };
  }

  function classify(scene, o) {
    if (o._sofiaDeco || o._sofiaChecked) return;
    o._sofiaChecked = true;
    if (o.type === 'Rectangle' && !o.parentContainer && o.isFilled) {
      if (o.width >= W - 30 && o.height >= H - 30) return skinFrameOuter(scene, o);
      if (o.width >= W - 46 && o.width <= W - 42 && o.height >= H - 46) return skinFrameInner(scene, o);
    }
    if (o.type === 'Rectangle' && o.isFilled && o.fillAlpha >= 0.5 && o.width >= 70 && o.height >= 36 && isNavy(o.fillColor)) {
      return skinPanel(scene, o);
    }
    if (o.type === 'Text' && !o.parentContainer && o.y < 80 && String(o.style.fontFamily).includes('Alagard')
        && parseFloat(o.style.fontSize) >= 16 && o.text.trim()) {
      return skinTitle(scene, o);
    }
  }
  function walk(scene, list) {
    for (const o of list.slice()) {
      if (o._sofiaDeco) continue;
      classify(scene, o);
      if (o.type === 'Container') walk(scene, o.list);
    }
  }

  function skin(scene) {
    scene._sofiaHosts = [];
    walk(scene, scene.children.list);
    const tick = (time) => {
      walk(scene, scene.children.list);
      scene._sofiaHosts = scene._sofiaHosts.filter(h => h.scene);
      for (const h of scene._sofiaHosts) {
        // Mantém as placas de título do tamanho do texto atual.
        const p = h._sofiaPlaque;
        if (p) {
          const { w, h: hh } = p.size();
          if (w !== p.w || hh !== p.h) { p.w = w; p.h = hh; drawPlaque(p.g, w, hh); }
        }
        if (h._sofiaHidden) {
          // Moldura: só acompanha a transparência da câmera (abertura/fechamento).
          for (const e of h._sofiaDecos) {
            const tw = e.deco._sofiaTwinkle;
            if (tw && !reduced()) e.deco.alpha = 0.35 + 0.6 * (0.5 + 0.5 * Math.sin(time * tw.speed + tw.phase));
          }
          continue;
        }
        sync(h);
      }
    };
    const onPostUpdate = () => tick(scene.time.now);
    scene.events.on('postupdate', onPostUpdate);
    scene.events.once('shutdown', () => { scene.events.off('postupdate', onPostUpdate); scene._sofiaHosts = []; });
  }

  window.SofiaMiniUI = Object.freeze({
    install(Scene, screens = []) {
      const play = (scene, objects, opening) => {
        if (reduced()) return;
        const camera = scene.cameras.main;
        const zoom = camera.zoom;
        const inputWasEnabled = scene.input.enabled;
        const entries = objects.filter(o => o.scene && o.visible && o.alpha > 0 && !o._sofiaDeco);
        if (!opening && !entries.length) return;
        scene.input.enabled = false;
        window.SofiaTransitions.lock();
        let finished = false;
        const saved = entries.map(o => ({o, alpha:o.alpha, y:o.y}));
        const finish = () => {
          if (finished) return;
          finished = true;
          scene.events.off('shutdown', cancel);
          for (const {o,alpha,y} of saved) if (o.scene) { o.alpha=alpha; o.y=y; }
          if (opening) { camera.alpha=1; camera.zoom=zoom; }
          if (!scene.closing && scene.sys.isActive()) scene.input.enabled=inputWasEnabled;
          window.SofiaTransitions.unlock();
        };
        const timeline = gsap.timeline({paused:true, onComplete:finish});
        const cancel = () => { timeline.kill(); finish(); };
        scene.events.once('shutdown', cancel);
        if (opening) {
          timeline.fromTo(camera, {alpha:0, zoom:zoom*.94}, {alpha:1,zoom,duration:.85,ease:'power3.out'},0);
        }
        // Molduras grandes permanecem juntas; textos, imagens e botões entram em sequência.
        const content = saved.filter(({o}) => !(opening && (o.type === 'Graphics' || (o.type === 'Rectangle' && o.width >= 490))));
        content.forEach(({o,alpha,y},i) => {
          const start=(opening ? .18 : 0)+Math.min(i,10)*.045;
          timeline.fromTo(o,{alpha:0,y:y+7},{alpha,y,duration:.48,ease:'power2.out',immediateRender:true},start);
        });
        timeline.play(0);
      };
      const original = Scene.prototype.create;
      Scene.prototype.create = function(...args) {
        this._miniCreating = true;
        this.closing = false;
        try { original.apply(this,args); } finally { this._miniCreating=false; }
        skin(this);
        play(this,this.children.list.slice(),true);
      };
      for (const name of screens) {
        const originalScreen=Scene.prototype[name];
        Scene.prototype[name]=function(...args) {
          if (this._miniCreating || this._miniBuildingScreen) return originalScreen.apply(this,args);
          const before=new Set(this.children.list);
          this._miniBuildingScreen = true;
          let result;
          try { result=originalScreen.apply(this,args); }
          finally { this._miniBuildingScreen = false; }
          walk(this, this.children.list);
          play(this,this.children.list.filter(o=>!before.has(o)),false);
          return result;
        };
      }
    },
    style(style = {}) {
      const font = String(style.fontFamily || "DM Sans");
      const size = parseFloat(style.fontSize) || 12;
      const title = font.includes("Alagard");
      const body = font.includes("DM Sans");
      return {color:"#FFFFFF", align:"center", ...style,
        fontSize: `${title && size >= 16 ? 18 : body && size >= 11 && size <= 14 ? Math.max(12,size) : size}px`,
        lineSpacing: style.lineSpacing ?? (body ? 2 : 0)};
    }
  });
})();
