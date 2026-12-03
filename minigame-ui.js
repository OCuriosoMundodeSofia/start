/* Identidade comum dos minigames, em coordenadas lógicas 544 x 384. */
window.SofiaMiniUI = Object.freeze({
  install(Scene, screens = []) {
    const reduced = () => !window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const play = (scene, objects, opening) => {
      if (reduced()) return;
      const camera = scene.cameras.main;
      const zoom = camera.zoom;
      const inputWasEnabled = scene.input.enabled;
      const entries = objects.filter(o => o.scene && o.visible && o.alpha > 0);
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
