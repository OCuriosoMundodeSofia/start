(() => {
    "use strict";
    const W = 544, H = 384, C = { blue: 0x2D3A9F, purple: 0x8E44AD, pink: 0xFFB7B2, white: 0xFFFFFF, panel: 0x24316F };
    const BUTTON = "animals_button_9slice";
    const QUESTIONS = [
        {
            nome: 'Girafa',
            pistas: 'Sou um mamífero.\nSou herbívoro.\nHabito savanas e florestas abertas.',
            opcoes: ['Girafa', 'Leão', 'Jacaré', 'Papagaio'],
            resposta: 'Girafa',
            grupo: 'Mamíferos',
            explicacao: 'A girafa é um mamífero, pois possui pelos e alimenta seus filhotes com leite. É herbívora, alimentando-se principalmente de folhas, e vive em savanas e florestas abertas.'
        },
        {
            nome: 'Jacaré',
            pistas: 'Sou um réptil.\nSou carnívoro.\nHabito rios, lagos e regiões pantanosas.',
            opcoes: ['Papagaio', 'Girafa', 'Jacaré', 'Leão'],
            resposta: 'Jacaré',
            grupo: 'Répteis',
            explicacao: 'O jacaré é um réptil que possui a pele coberta por escamas. É carnívoro, alimentando-se de peixes e outros animais, e vive principalmente próximo à água.'
        },
        {
            nome: 'Papagaio',
            pistas: 'Sou uma ave.\nAlimento-me principalmente de frutos e sementes.\nHabito florestas e regiões arborizadas.',
            opcoes: ['Leão', 'Papagaio', 'Jacaré', 'Girafa'],
            resposta: 'Papagaio',
            grupo: 'Aves',
            explicacao: 'O papagaio pertence ao grupo das aves, pois possui penas, bico e asas. Alimenta-se principalmente de frutos e sementes, encontrados nas florestas onde vive.'
        },
        {
            nome: 'Leão',
            pistas: 'Sou um mamífero.\nSou carnívoro.\nHabito savanas e campos abertos.',
            opcoes: ['Jacaré', 'Girafa', 'Leão', 'Papagaio'],
            resposta: 'Leão',
            grupo: 'Mamíferos',
            explicacao: 'Assim como a girafa, o leão é um mamífero. Entretanto, é carnívoro e se alimenta de outros animais. Vive principalmente em savanas e campos abertos, onde encontra suas presas.'
        }
    ];
    const ASSETS = { Girafa: ["animals_girafa", "assets/sprites/animals/girafa.png"], "Leão": ["animals_leao", "assets/sprites/animals/leao.png"], "Jacaré": ["animals_jacare", "assets/sprites/animals/jacare.png"], Papagaio: ["animals_papagaio", "assets/sprites/animals/papagaio.png"] };
    class AnimalsScene extends Phaser.Scene {
        constructor() { super({ key: "Animals_Menu" }); }
        init() { this.index = 0; this.closing = false; this.answered = false; this.items = []; }
        preload() {
            if (!this.textures.exists(BUTTON)) this.load.image(BUTTON, "assets/sprites/puzzle/botao.png");
            for (const [key, path] of Object.values(ASSETS)) if (!this.textures.exists(key)) this.load.image(key, path);
        }
        create() {
            this.input.enabled = true;
            this.cameras.main.setZoom(window.ZOO_RENDER_SCALE || 1).centerOn(W / 2, H / 2);
            this.add.rectangle(W / 2, H / 2, W - 28, H - 28, C.blue).setStrokeStyle(4, C.white);
            this.add.rectangle(W / 2, H / 2, W - 44, H - 44, C.purple, .65).setStrokeStyle(2, C.pink);
            this.button(45, 45, "X", 34, 34, () => this.close(false), true).setDepth(100);
            this.keys = this.input.keyboard?.addKeys({ esc: Phaser.Input.Keyboard.KeyCodes.ESC });
            this.showMenu();
        }
        update() { if (this.keys && Phaser.Input.Keyboard.JustDown(this.keys.esc)) this.close(false); }
        keep(obj) { this.items.push(obj); return obj; }
        clear() { for (const obj of this.items) obj.destroy(); this.items = []; }
        text(x, y, value, size = 12, font = "DM Sans", color = "#FFFFFF", width = 420, permanent = false, centered = false) {
            const resolution = Math.min(4, Math.max(2, Math.ceil(this.scale.displaySize.width / W * (window.devicePixelRatio || 1))));
            const t = this.add.text(x, y, value, window.SofiaMiniUI.style({ fontFamily: font, fontSize: `${size}px`, color, align: centered ? "center" : "left", wordWrap: { width }, lineSpacing: 3 })).setOrigin(centered ? .5 : 0, .5).setResolution(resolution);
            t.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
            return permanent ? t : this.keep(t);
        }
        title(value) { return this.text(W / 2, 49, value, 16, "Alagard", "#FFFFFF", 390, false, true); }
        panel(x, y, w, h) { return this.keep(this.add.rectangle(x, y, w, h, C.panel, .94).setStrokeStyle(2, C.pink)); }
        button(x, y, label, w, h, action, permanent = false) {
            const bg = this.textures.exists(BUTTON) ? this.add.nineslice(0, 0, BUTTON, undefined, w, h, 9, 9, 9, 9) : this.add.rectangle(0, 0, w, h, 0xE4C8EF).setStrokeStyle(2, C.white);
            const t = this.text(0, 0, label, 14, "Pixelify Sans", "#3B0050", w - 12, true, true);
            const btn = this.add.container(x, y, [bg, t]).setSize(w, h).setInteractive({ useHandCursor: true });
            btn.on("pointerdown", action);
            return permanent ? btn : this.keep(btn);
        }
        showMenu() {
            this.clear(); this.title("DESCOBRINDO OS ANIMAIS");
            this.panel(272, 190, 452, 210);
            const pic=this.keep(this.add.image(410,175,ASSETS.Girafa[0])); pic.setScale(Math.min(118/pic.width,145/pic.height));
            this.text(64, 117, "Uma aventura pela biologia", 16, "Alagard", "#FFB347",270);
            this.text(64, 185, "Explore as características dos animais e descubra os grupos de vertebrados.", 13, "DM Sans", "#FFFFFF", 252);
            this.button(272, 319, "COMEÇAR", 150, 42, () => this.showInstructions());
        }
        showInstructions() {
            this.clear(); this.title("COMO JOGAR");
            const rows=["Descubra os animais através das pistas disponíveis sobre o grupo de vertebrados que eles pertencem, seus hábitos alimentares e seus habitats.","Escolha o animal correto.","Se errar, tente novamente."];
            rows.forEach((value,i)=>{const y=[130,216,273][i];this.panel(272,y,452,[88,50,50][i]);this.panel(80,y,34,34);this.text(80,y,String(i+1),18,"Alagard","#FFD166",30,false,true);this.text(108,y,value,12,"DM Sans","#FFFFFF",370);});
            this.button(272, 319, "COMEÇAR", 150, 42, () => this.showQuestion());
        }
        showQuestion() {
            this.clear(); this.answered = false; const q = QUESTIONS[this.index];
            this.title(`DESCUBRA O ANIMAL  ${this.index + 1}/${QUESTIONS.length}`);
            this.panel(272, 115, 430, 88);
            this.text(72, 115, q.pistas, 12, "DM Sans", "#FFFFFF", 400);
            this.text(427, 115, "?", 64, "Alagard", "#FFD166", 80).setFontSize(64);
            const status = this.text(57, 343, "Escolha o animal correspondente às pistas.", 11, "Pixelify Sans", "#FFE7B5");
            q.opcoes.forEach((name, j) => {
                const x = j % 2 === 0 ? 160 : 384, y = j < 2 ? 202 : 285;
                const card = this.panel(x, y, 205, 76).setInteractive({ useHandCursor: true });
                const [key] = ASSETS[name];
                if (this.textures.exists(key)) {
                    const pic = this.keep(this.add.image(x, y - 10, key));
                    pic.setScale(Math.min(110 / pic.width, 48 / pic.height));
                    if (pic.texture) pic.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
                }
                this.text(x - 90, y + 25, name, 12, "DM Sans", "#FFFFFF", 180);
                card.on("pointerdown", () => {
                    if (this.answered) return;
                    if (name !== q.resposta) { status.setText("Resposta incorreta! Tente novamente.").setColor("#FFB7B2"); return; }
                    this.answered = true; this.showFeedback(q);
                });
            });
        }
        showFeedback(q) {
            this.clear(); this.title("VOCÊ ACERTOU!"); this.panel(272, 190, 452, 208);
            const [key] = ASSETS[q.nome];
            if (this.textures.exists(key)) { const pic = this.keep(this.add.image(130, 190, key)); pic.setScale(Math.min(128 / pic.width, 145 / pic.height)); pic.texture.setFilter(Phaser.Textures.FilterMode.LINEAR); }
            this.text(215, 119, `${q.nome} - ${q.grupo}`, 14, "Alagard", "#FFB347", 268);
            this.text(215, 193, q.explicacao, 12, "DM Sans", "#FFFFFF", 268);
            this.button(272, 326, "PRÓXIMO", 160, 42, () => { if (!this.answered) return; this.answered = false; this.index++; if (this.index < QUESTIONS.length) this.showQuestion(); else this.showFinal(); });
        }
        showFinal() {
            this.clear(); this.title("PARABÉNS!"); this.panel(272, 178, 430, 180);
            this.text(82, 178, "Você concluiu o desafio!\n\nAgora você conhece um pouco mais sobre os animais vertebrados.", 15, "DM Sans", "#FFFFFF", 380);
            this.button(272, 319, "CONTINUAR", 160, 42, () => this.close(true));
        }
        close(completed) { if (this.closing || window.SofiaTransitions.busy) return; this.closing = true; this.input.enabled = false;
            window.SofiaTransitions.minigame(this, () => {
                this.game.events.emit("minigame:closed", "animals", completed); this.scene.stop(); this.scene.resume("MainScene");
            }); }
    }
    window.SofiaMiniUI.install(AnimalsScene, ['showMenu', 'showInstructions', 'showQuestion', 'showFeedback', 'showFinal']);
    window.MINIGAME_SCENES = window.MINIGAME_SCENES || [];
    if (!window.MINIGAME_SCENES.some(item => item.id === "animals")) window.MINIGAME_SCENES.push({ id: "animals", key: "Animals_Menu", scene: AnimalsScene });
})();
