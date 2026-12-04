(() => {
    "use strict";

    // ============================================================
    // MINIGAME 2 — Escolha do Look (Análise Combinatória)
    // ============================================================

    const VIEW_WIDTH = 17 * 32;
    const VIEW_HEIGHT = 12 * 32;
    const COLORS = {
        blue: 0x2D3A9F,
        darkBlue: 0x24316F,
        purple: 0x8E44AD,
        darkPurple: 0x4A2066,
        pink: 0xFFB7B2,
        white: 0xFFFFFF,
        gold: 0xFFD166,
        green: 0x4CD964,
        yellow: 0xF5C542,
        gray: 0x6C6F85
    };

    const SCENE_KEY = "MiniGame_look";
    const FRAME_INNER = 22;

    const BUTTON_KEY = "look_botao_9slice";
    const BUTTON_PATH = "assets/sprites/puzzle/botao.png";
    const BUTTON_SLICE = 9;
    const BUTTON_TEXT_COLOR = "#3B0050";

    const FONT_TITLE = '"Alagard", monospace';
    const FONT_TEXT1 = '"Pixelify Sans", monospace';
    const FONT_TEXT2 = '"DM Sans", sans-serif';

    const COLOR_PALETTE = {
        roxo:  { id: "roxo",  label: "Roxo",  hex: "#7C00BB", num: 0x7C00BB, dark: "#4A0070", stroke: "#C066F0" },
        azul:  { id: "azul",  label: "Azul",  hex: "#8799BC", num: 0x8799BC, dark: "#566788", stroke: "#C2D0EB" },
        preto: { id: "preto", label: "Preto", hex: "#313131", num: 0x313131, dark: "#161616", stroke: "#8A8A8A" }
    };

    const CLOTHES_SPRITES = {
        camisa: {
            roxo:  { key: "look_camisa_roxo",  path: "assets/sprites/looks/clothes/look_0.png" },
            azul:  { key: "look_camisa_azul",  path: "assets/sprites/looks/clothes/look_1.png" },
            preto: { key: "look_camisa_preto", path: "assets/sprites/looks/clothes/look_2.png" }
        },
        calca: {
            roxo:  { key: "look_calca_roxo",   path: "assets/sprites/looks/clothes/look_3.png" },
            azul:  { key: "look_calca_azul",   path: "assets/sprites/looks/clothes/look_4.png" },
            preto: { key: "look_calca_preto",  path: "assets/sprites/looks/clothes/look_5.png" }
        },
        calcado: {
            roxo:  { key: "look_calcado_roxo",  path: "assets/sprites/looks/clothes/look_6.png" },
            azul:  { key: "look_calcado_azul",  path: "assets/sprites/looks/clothes/look_7.png" },
            preto: { key: "look_calcado_preto", path: "assets/sprites/looks/clothes/look_8.png" }
        }
    };

    // Ordem dos 27 sprites combinados da Sofia (assets/sprites/looks/sofia/sofia_look_00..26.png):
    // índice = calça * 9 + camisa * 3 + calçado
    const SOFIA_CALCA_ORDER   = { azul: 0, roxo: 1, preto: 2 };
    const SOFIA_CAMISA_ORDER  = { roxo: 0, azul: 1, preto: 2 };
    const SOFIA_CALCADO_ORDER = { preto: 0, roxo: 1, azul: 2 };

    function getSofiaLookIndex(look) {
        return SOFIA_CALCA_ORDER[look.calca] * 9
            + SOFIA_CAMISA_ORDER[look.camisa] * 3
            + SOFIA_CALCADO_ORDER[look.calcado];
    }

    function getSofiaLookKey(index) {
        return `look_sofia_${String(index).padStart(2, "0")}`;
    }

    function getSofiaLookPath(index) {
        return `assets/sprites/looks/sofia/sofia_look_${String(index).padStart(2, "0")}.png`;
    }

    const CATEGORIES = [
        {
            id: "camisa",
            label: "CAMISA",
            options: ["roxo", "azul", "preto"]
        },
        {
            id: "calca",
            label: "CALÇA",
            options: ["roxo", "azul", "preto"]
        },
        {
            id: "calcado",
            label: "CALÇADO",
            options: ["roxo", "azul", "preto"]
        }
    ];

    const TOTAL_COMBINATIONS = CATEGORIES.reduce((acc, cat) => acc * cat.options.length, 1);

    const FEEDBACK_STYLE = {
        correct:   { fill: COLORS.green,  symbol: "✓", label: "Cor e peça certas" },
        misplaced: { fill: COLORS.yellow, symbol: "⇄", label: "Cor certa, outra peça" },
        absent:    { fill: COLORS.gray,   symbol: "✕", label: "Cor não está aqui" }
    };

    const CHALLENGE_OPTIONS = [9, 18, 27, 36];

    const EXPLANATION_TEXT =
        "Pelo Princípio Fundamental da Contagem, quando fazemos escolhas em etapas, " +
        "multiplicamos a quantidade de opções de cada categoria.\n\n" +
        "Com 3 camisas, 3 calças e 3 calçados, existem 3 × 3 × 3 = 27 looks diferentes possíveis!";

    function evaluateGuess(guess, target) {
        const result = ["absent", "absent", "absent"];
        const remaining = {};

        for (let i = 0; i < CATEGORIES.length; i += 1) {
            const cat = CATEGORIES[i].id;
            if (guess[cat] === target[cat]) {
                result[i] = "correct";
            } else {
                const targetColor = target[cat];
                remaining[targetColor] = (remaining[targetColor] || 0) + 1;
            }
        }

        for (let i = 0; i < CATEGORIES.length; i += 1) {
            if (result[i] === "correct") continue;
            const cat = CATEGORIES[i].id;
            const color = guess[cat];
            if (remaining[color] > 0) {
                result[i] = "misplaced";
                remaining[color] -= 1;
            }
        }

        return result;
    }

    function comboKey(look) {
        return `${look.camisa}|${look.calca}|${look.calcado}`;
    }

    const SECRET_LOOK = {
        camisa: "roxo",
        calca: "azul",
        calcado: "preto"
    };

    class Minigame2Scene extends Phaser.Scene {
        constructor() {
            super(SCENE_KEY);
        }

        init(data) {
            this.dataForMinigame = data || {};
            this.secretLook = { ...SECRET_LOOK };
            this.selected = {
                camisa: CATEGORIES[0].options[0],
                calca: CATEGORIES[1].options[0],
                calcado: CATEGORIES[2].options[0]
            };
            this.testedMap = new Map();
            this.recentHistory = [];
            this.foundAll = false;
            this.phase = "instructions";
            this.finished = false;
            this.closing = false;
        }

        preload() {
            if (!this.textures.exists("sofia-pijama0")) {
                this.load.image("sofia-pijama0", "assets/sprites/characters/sofia/default/sofia-pijama0.png");
            }

            if (!this.textures.exists(BUTTON_KEY)) {
                this.load.image(BUTTON_KEY, BUTTON_PATH);
            }

            for (const cat of CATEGORIES) {
                for (const colorId of cat.options) {
                    const spriteInfo = CLOTHES_SPRITES[cat.id][colorId];
                    if (spriteInfo && spriteInfo.path && !this.textures.exists(spriteInfo.key)) {
                        this.load.image(spriteInfo.key, spriteInfo.path);
                    }
                }
            }

            for (let i = 0; i < TOTAL_COMBINATIONS; i += 1) {
                const key = getSofiaLookKey(i);
                if (!this.textures.exists(key)) {
                    this.load.image(key, getSofiaLookPath(i));
                }
            }
        }

        makeText(x, y, content, style) {
            const scale = (this.scale.displaySize.width / VIEW_WIDTH) * (window.devicePixelRatio || 1);
            const resolution = Math.min(4, Math.max(2, Math.ceil(scale)));
            const text = this.add.text(x, y, content, window.SofiaMiniUI.style(style)).setResolution(resolution);
            text.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
            return text;
        }

        makeButton(x, y, label, { width, height = 38, fontSize = "13px", fontFamily = FONT_TEXT1, iconKey = null, onClick }) {
            const text = this.makeText(0, 0, label, {
                fontFamily,
                fontSize,
                color: BUTTON_TEXT_COLOR
            }).setOrigin(0.5);
            const hasIcon = !!iconKey && this.textures.exists(iconKey);
            const w = Math.max(BUTTON_SLICE * 2, width || Math.ceil(text.width) + (hasIcon ? 50 : 34));
            const h = Math.max(BUTTON_SLICE * 2, height);
            const slice = this.add.nineslice(0, 0, BUTTON_KEY, undefined, w, h,
                BUTTON_SLICE, BUTTON_SLICE, BUTTON_SLICE, BUTTON_SLICE);
            const children = [slice, text];
            if (hasIcon) {
                const icon = this.add.image(-w / 2 + 20, 0, iconKey).setDisplaySize(16, 16).setOrigin(0.5);
                text.setX(10);
                children.push(icon);
            }
            const button = this.add.container(x, y, children).setSize(w, h);
            button.setInteractive({ useHandCursor: true });
            button.on("pointerdown", onClick);
            return button;
        }

        applyPixelArtFilters() {
            for (const cat of CATEGORIES) {
                for (const colorId of cat.options) {
                    const key = CLOTHES_SPRITES[cat.id][colorId].key;
                    if (this.textures.exists(key)) {
                        this.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
                    }
                }
            }
            for (let i = 0; i < TOTAL_COMBINATIONS; i += 1) {
                const key = getSofiaLookKey(i);
                if (this.textures.exists(key)) {
                    this.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
                }
            }
        }

        create() {
            this.input.enabled = true;
            const { title = "Escolha do Look" } = this.dataForMinigame;

            const renderScale = window.ZOO_RENDER_SCALE || 1;
            this.cameras.main.setZoom(renderScale).centerOn(VIEW_WIDTH / 2, VIEW_HEIGHT / 2);

            this.add.rectangle(VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_WIDTH - 28, VIEW_HEIGHT - 28, COLORS.blue)
                .setStrokeStyle(4, COLORS.white);
            this.add.rectangle(VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_WIDTH - 44, VIEW_HEIGHT - 44, COLORS.purple, 0.65)
                .setStrokeStyle(2, COLORS.pink);

            this.applyPixelArtFilters();

            this.titleText = this.makeText(VIEW_WIDTH / 2, 42, title, {
                fontFamily: FONT_TITLE,
                fontSize: "18px",
                color: "#FFFFFF",
                align: "center"
            }).setOrigin(0.5);

            const previewLeft = 112 - 156 / 2;
            this.exitButton = this.makeButton(previewLeft + 17, FRAME_INNER + 6 + 17, "X", {
                width: 34,
                height: 34,
                fontSize: "16px",
                onClick: () => this.close(this.finished)
            });

            this.keys = this.input.keyboard.addKeys({
                esc: Phaser.Input.Keyboard.KeyCodes.ESC
            });

            this.playContainer = this.add.container(0, 0).setVisible(false).setAlpha(0);

            this.buildCombinedPreview();
            this.buildSelectors();
            this.buildHistoryPanel();
            this.refreshSelectionVisuals();
            this.showPresentation();
        }

        showPresentation() {
            this.phase = "presentation";
            const group = this.add.container(0,0).setDepth(20);
            const card = this.add.rectangle(272,190,452,210,COLORS.darkBlue,.94).setStrokeStyle(2,COLORS.pink);
            const head = this.makeText(64,113,"Escolha do look",{fontFamily:FONT_TITLE,fontSize:"18px",color:"#FFD166"}).setOrigin(0,0);
            const text = this.makeText(64,150,"Escolha uma camisa, uma calça e um calçado para montar o look da Sofia.",{fontFamily:FONT_TEXT2,fontSize:"13px",align:"left",wordWrap:{width:260},lineSpacing:4}).setOrigin(0,0);
            const pic = this.add.image(407, 177, "sofia-pijama0").setDisplaySize(135, 135);
            const button=this.makeButton(272,330,"CONTINUAR",{width:160,height:42,onClick:()=>{group.destroy(true);this.showInstructions();}});
            group.add([card,head,text,pic,button]);
        }

        showInstructions() {
            this.phase = "instructions";
            this.instructionsContainer = this.add.container(0, 0).setDepth(20);

            const card = this.add.rectangle(VIEW_WIDTH / 2, 195, 452, 214, COLORS.darkBlue, 0.9)
                .setStrokeStyle(2, COLORS.pink);

            const heading = this.makeText(64, 102, "Como jogar", {
                fontFamily: FONT_TITLE,
                fontSize: "16px",
                color: "#FFD166",
                align: "left"
            }).setOrigin(0, 0.5);

            const intro = this.makeText(
                64,
                132,
                "Escolha uma camisa, uma calça e um calçado para montar o look da Sofia e clique em TESTAR LOOK.",
                {
                    fontFamily: FONT_TEXT2,
                    fontSize: "11px",
                    color: "#FFFFFF",
                    align: "left",
                    lineSpacing: 4,
                    wordWrap: { width: 390 }
                }
            ).setOrigin(0, 0.5);

            const hintsContainer = this.add.container(0, 0);
            const hintRows = [
                { fill: COLORS.green,  symbol: "✓", name: "Verde:",   nameColor: "#4CD964", desc: "cor e peça certas." },
                { fill: COLORS.yellow, symbol: "⇄", name: "Amarelo:", nameColor: "#F5C542", desc: "cor certa, mas em outra peça." },
                { fill: COLORS.gray,   symbol: "✕", name: "Cinza:",   nameColor: "#B2B6CC", desc: "essa cor não faz parte do look." }
            ];
            let maxRowW = 0;
            hintRows.forEach((row, idx) => {
                const ry = 181 + idx * 34;
                const rowCard = this.add.rectangle(208, ry, 416, 29, COLORS.darkBlue, 1).setStrokeStyle(1, COLORS.pink);
                const badge = this.add.rectangle(12, ry, 16, 14, row.fill)
                    .setStrokeStyle(1, COLORS.white, 0.85);
                const sym = this.makeText(12, ry, row.symbol, {
                    fontFamily: FONT_TEXT1,
                    fontSize: "9px",
                    color: "#FFFFFF"
                }).setOrigin(0.5);
                const nameText = this.makeText(24, ry, row.name, {
                    fontFamily: FONT_TEXT2,
                    fontSize: "11px",
                    fontStyle: "bold",
                    color: row.nameColor
                }).setOrigin(0, 0.5);
                const descText = this.makeText(24 + nameText.width + 4, ry, row.desc, {
                    fontFamily: FONT_TEXT2,
                    fontSize: "11px",
                    color: "#FFFFFF"
                }).setOrigin(0, 0.5);
                maxRowW = Math.max(maxRowW, 24 + nameText.width + 4 + descText.width);
                hintsContainer.add([rowCard, badge, sym, nameText, descText]);
            });
            hintsContainer.setX(64);

            const footer = this.makeText(
                64,
                278,
                "Descubra a combinação secreta para desbloquear o desafio final!",
                {
                    fontFamily: FONT_TEXT2,
                    fontSize: "11px",
                    color: "#FFFFFF",
                    align: "left",
                    wordWrap: { width: 390 }
                }
            ).setOrigin(0, 0.5);

            const startBtn = this.makeButton(VIEW_WIDTH / 2, 332, "COMEÇAR", {
                width: 150,
                height: 42,
                fontSize: "13px",
                onClick: () => this.startPlay()
            });

            this.instructionsContainer.add([card, heading, intro, hintsContainer, footer, startBtn]);
        }

        startPlay() {
            if (this.phase !== "instructions") return;
            this.phase = "play";

            if (this.instructionsContainer) {
                this.instructionsContainer.destroy(true);
                this.instructionsContainer = null;
            }

            this.playContainer.setVisible(true).setAlpha(0);
            this.tweens.add({
                targets: this.playContainer,
                alpha: 1,
                duration: 240,
                ease: "Sine.easeOut"
            });
        }

        buildCombinedPreview() {
            const panelX = 112;
            const panelY = 186;
            const panelW = 156;
            const panelH = 236;

            const card = this.add.rectangle(panelX, panelY, panelW, panelH, COLORS.darkBlue, 0.85)
                .setStrokeStyle(2, COLORS.pink);
            const header = this.makeText(panelX - panelW / 2 + 10, 80, "LOOK COMBINADO", {
                fontFamily: FONT_TEXT1,
                fontSize: "10px",
                color: "#FFB7B2"
            }).setOrigin(0, 0.5);

            const mirrorBg = this.add.rectangle(panelX, 184, 104, 178, 0x26317D, 0.7)
                .setStrokeStyle(1.5, COLORS.white, 0.35);

            const initialSofiaKey = getSofiaLookKey(getSofiaLookIndex(this.selected));
            this.previewSofia = this.add.image(panelX, 184, initialSofiaKey)
                .setDisplaySize(160, 160);

            this.statusText = this.makeText(panelX - panelW / 2 + 7, 286, "Escolha as peças e teste!", {
                fontFamily: FONT_TEXT2,
                fontSize: "10px",
                color: "#FFFFFF",
                align: "left",
                wordWrap: { width: panelW - 14 }
            }).setOrigin(0, 0.5);

            this.testButton = this.makeButton(panelX, 332, "TESTAR LOOK", {
                width: panelW,
                height: 36,
                fontSize: "12px",
                onClick: () => this.testCurrentLook()
            });

            this.playContainer.add([
                card, header, mirrorBg,
                this.previewSofia,
                this.statusText,
                this.testButton
            ]);
        }

        buildSelectors() {
            const panelX = 357;
            const panelY = 148;
            const panelW = 310;
            const panelH = 160;

            const panel = this.add.rectangle(panelX, panelY, panelW, panelH, COLORS.darkBlue, 0.78)
                .setStrokeStyle(2, COLORS.white, 0.85);
            this.playContainer.add(panel);

            this.optionButtons = { camisa: {}, calca: {}, calcado: {} };

            const rowYs = [95, 148, 201];
            const cardW = 68;
            const cardH = 42;
            const startX = 306;
            const gapX = 76;

            CATEGORIES.forEach((cat, rowIdx) => {
                const ry = rowYs[rowIdx];
                const label = this.makeText(212, ry, cat.label, {
                    fontFamily: FONT_TEXT1,
                    fontSize: "11px",
                    color: "#FFB7B2"
                }).setOrigin(0, 0.5);
                this.playContainer.add(label);

                cat.options.forEach((colorId, colIdx) => {
                    const cx = startX + colIdx * gapX;
                    const spriteInfo = CLOTHES_SPRITES[cat.id][colorId];
                    const palette = COLOR_PALETTE[colorId];

                    const bg = this.add.rectangle(0, 0, cardW, cardH, 0x24316F, 0.95)
                        .setStrokeStyle(2, COLORS.white, 0.45);

                    const iconSize = cat.id === "calca" ? 48 : (cat.id === "calcado" ? 44 : 36);
                    const iconY = cat.id === "calca" ? -9 : -6;
                    const icon = this.add.image(0, iconY, spriteInfo.key).setDisplaySize(iconSize, iconSize);

                    const nameText = this.makeText(0, 13, palette.label, {
                        fontFamily: FONT_TEXT1,
                        fontSize: "9px",
                        color: "#FFFFFF"
                    }).setOrigin(0.5);

                    const card = this.add.container(cx, ry, [bg, icon, nameText]).setSize(cardW, cardH);
                    card.setInteractive({ useHandCursor: true });
                    card.on("pointerdown", () => this.selectPiece(cat.id, colorId));
                    card.on("pointerover", () => {
                        if (this.phase === "play") card.setScale(1.04);
                    });
                    card.on("pointerout", () => card.setScale(1));

                    this.optionButtons[cat.id][colorId] = { card, bg };
                    this.playContainer.add(card);
                });
            });

            const legendY = 239;
            const legendItems = [
                { x: 224, color: COLORS.green,  text: "✓ Cor e peça" },
                { x: 332, color: COLORS.yellow, text: "⇄ Outra peça" },
                { x: 438, color: COLORS.gray,   text: "✕ Não tem" }
            ];
            for (const item of legendItems) {
                const dot = this.add.rectangle(item.x, legendY, 10, 10, item.color)
                    .setStrokeStyle(1, COLORS.white);
                const txt = this.makeText(item.x + 9, legendY, item.text, {
                    fontFamily: FONT_TEXT1,
                    fontSize: "9px",
                    color: "#FFFFFF"
                }).setOrigin(0, 0.5);
                this.playContainer.add([dot, txt]);
            }
        }

        buildHistoryPanel() {
            const panelX = 357;
            const panelY = 300;
            const panelW = 310;
            const panelH = 100;

            const panel = this.add.rectangle(panelX, panelY, panelW, panelH, COLORS.darkBlue, 0.82)
                .setStrokeStyle(2, COLORS.pink, 0.85);
            const header = this.makeText(panelX - panelW / 2 + 12, 261, "COMBINAÇÕES TESTADAS", {
                fontFamily: FONT_TEXT1,
                fontSize: "9px",
                color: "#FFB7B2"
            }).setOrigin(0, 0.5);

            this.historyEmptyText = this.makeText(panelX - panelW / 2 + 12, 308, "Nenhuma tentativa ainda", {
                fontFamily: FONT_TEXT2,
                fontSize: "11px",
                color: "#7E87C4"
            }).setOrigin(0, 0.5);

            this.historyListContainer = this.add.container(0, 0);
            this.playContainer.add([panel, header, this.historyEmptyText, this.historyListContainer]);
        }

        renderRecentHistory() {
            this.historyListContainer.removeAll(true);

            const maxVisible = 5;
            const visible = this.recentHistory.slice(-maxVisible);
            this.historyEmptyText.setVisible(visible.length === 0);
            if (visible.length === 0) return;

            const panelX = 357;
            const cardW = 52;
            const cardH = 64;
            const stepX = 58;
            const startX = panelX - ((visible.length - 1) * stepX) / 2;
            const cardY = 308;
            const rowYs = [-18, 0, 18];

            visible.forEach((entry, idx) => {
                const cx = startX + idx * stepX;
                const isLatest = idx === visible.length - 1;

                const bg = this.add.rectangle(0, 0, cardW, cardH, 0x232B6B, 0.95)
                    .setStrokeStyle(isLatest ? 2 : 1.2, isLatest ? COLORS.gold : COLORS.white, isLatest ? 1 : 0.45);

                const items = [bg];
                CATEGORIES.forEach((cat, rIdx) => {
                    const spriteInfo = CLOTHES_SPRITES[cat.id][entry.look[cat.id]];
                    const fb = FEEDBACK_STYLE[entry.feedback[rIdx]];
                    const ry = rowYs[rIdx];

                    const iconSize = cat.id === "calca" ? 28 : 24;
                    const iconY = cat.id === "calca" ? ry - 2 : ry;
                    const sprite = this.add.image(-9, iconY, spriteInfo.key).setDisplaySize(iconSize, iconSize);
                    const badge = this.add.rectangle(13, ry, 16, 13, fb.fill)
                        .setStrokeStyle(1, COLORS.white, 0.8);
                    const sym = this.makeText(13, ry, fb.symbol, {
                        fontFamily: FONT_TEXT1,
                        fontSize: "9px",
                        color: "#FFFFFF"
                    }).setOrigin(0.5);
                    items.push(sprite, badge, sym);
                });

                const card = this.add.container(cx, cardY, items).setSize(cardW, cardH);
                card.setInteractive({ useHandCursor: true });
                card.on("pointerdown", () => {
                    if (this.phase !== "play") return;
                    this.selected = { ...entry.look };
                    this.refreshSelectionVisuals();
                });

                this.historyListContainer.add(card);

                if (isLatest) {
                    this.tweens.add({
                        targets: card,
                        scale: { from: 0.82, to: 1 },
                        duration: 180,
                        ease: "Back.easeOut"
                    });
                }
            });
        }

        selectPiece(categoryId, colorId) {
            if (this.phase !== "play") return;
            this.selected[categoryId] = colorId;
            this.refreshSelectionVisuals();
            this.statusText.setText("Clique em TESTAR LOOK!").setColor("#FFFFFF");
        }

        refreshSelectionVisuals() {
            const sofiaKey = getSofiaLookKey(getSofiaLookIndex(this.selected));
            this.previewSofia.setTexture(sofiaKey).setDisplaySize(160, 160);

            for (const cat of CATEGORIES) {
                for (const colorId of cat.options) {
                    const isSelected = this.selected[cat.id] === colorId;
                    const { bg } = this.optionButtons[cat.id][colorId];
                    if (isSelected) {
                        bg.setFillStyle(0x4E3299, 1).setStrokeStyle(2.5, COLORS.gold, 1);
                    } else {
                        bg.setFillStyle(0x24316F, 0.95).setStrokeStyle(1.5, COLORS.white, 0.4);
                    }
                }
            }
        }

        testCurrentLook() {
            if (this.phase !== "play") return;

            const current = { ...this.selected };
            const key = comboKey(current);
            const feedback = evaluateGuess(current, this.secretLook);
            const entry = { look: current, feedback };

            if (!this.testedMap.has(key)) {
                this.testedMap.set(key, entry);
                if (this.testedMap.size >= TOTAL_COMBINATIONS) {
                    this.foundAll = true;
                }
            }

            this.recentHistory.push(entry);
            this.renderRecentHistory();

            const allCorrect = feedback.every((f) => f === "correct");
            if (allCorrect) {
                this.onLookGuessed();
                return;
            }

            const greens = feedback.filter((f) => f === "correct").length;
            const yellows = feedback.filter((f) => f === "misplaced").length;
            const pecaText = (n) => (n === 1 ? "peça certa" : "peças certas");
            const corText = (n) => (n === 1 ? "cor" : "cores");
            const corCertaText = (n) => (n === 1 ? "cor certa" : "cores certas");
            if (greens > 0 && yellows > 0) {
                this.statusText.setText(`${greens} ${pecaText(greens)} e ${yellows} ${corText(yellows)} em outra peça!`).setColor("#8DFFB2");
            } else if (greens > 0) {
                const label = greens === 1 ? "peça com cor e categoria certas" : "peças com cor e categoria certas";
                this.statusText.setText(`${greens} ${label}!`).setColor("#8DFFB2");
            } else if (yellows > 0) {
                this.statusText.setText(`${yellows} ${corCertaText(yellows)}, mas em outra peça!`).setColor("#FFD166");
            } else {
                this.statusText.setText("Nenhuma cor acertou. Tente outras!").setColor("#FFB7B2");
            }
        }

        onLookGuessed() {
            this.phase = "transition";
            this.testButton.disableInteractive();
            this.statusText.setText(
                this.foundAll
                    ? `Incrível! Você achou o look e todas as ${TOTAL_COMBINATIONS} combinações!`
                    : "Look perfeito encontrado!"
            ).setColor("#8DFFB2");

            const flash = this.add.rectangle(112, 184, 104, 178, COLORS.white, 0.55).setDepth(25);
            this.tweens.add({
                targets: flash,
                alpha: 0,
                duration: 550,
                onComplete: () => flash.destroy()
            });

            this.time.delayedCall(900, () => this.showCountingChallenge());
        }

        showCountingChallenge() {
            this.phase = "challenge";

            this.tweens.add({
                targets: this.playContainer,
                alpha: 0,
                duration: 380,
                onComplete: () => {
                    this.playContainer.setVisible(false);
                }
            });

            this.challengeContainer = this.add.container(0, 0).setDepth(30).setAlpha(0);

            const heading = this.makeText(VIEW_WIDTH / 2, 114, "Desafio da Contagem!", {
                fontFamily: FONT_TITLE,
                fontSize: "20px",
                color: "#FFD166",
                align: "center"
            }).setOrigin(0.5);

            const totalTested = this.testedMap.size;
            const comboWord = totalTested === 1 ? "combinação" : "combinações";
            const summary = this.makeText(
                48,
                172,
                `Você encontrou o look perfeito após testar ${totalTested} ${comboWord}!\n` +
                "Com 3 camisas, 3 calças e 3 calçados,\nquantos looks diferentes podem ser montados ao todo?",
                {
                    fontFamily: FONT_TEXT2,
                    fontSize: "13px",
                    color: "#FFFFFF",
                    align: "left",
                    lineSpacing: 5,
                    wordWrap: { width: VIEW_WIDTH - 96 }
                }
            ).setOrigin(0, 0.5);

            const feedbackText = this.makeText(50, 306, "", {
                fontFamily: FONT_TEXT2,
                fontSize: "12px",
                color: "#FFD166",
                align: "left",
                wordWrap: { width: VIEW_WIDTH - 100 }
            }).setOrigin(0, 0.5);

            this.challengeContainer.add([heading, summary, feedbackText]);

            const btnGap = 90;
            const btnStartX = VIEW_WIDTH / 2 - ((CHALLENGE_OPTIONS.length - 1) * btnGap) / 2;
            CHALLENGE_OPTIONS.forEach((value, idx) => {
                const btn = this.makeButton(btnStartX + idx * btnGap, 244, String(value), {
                    width: 72,
                    height: 44,
                    fontSize: "16px",
                    fontFamily: FONT_TEXT2,
                    onClick: () => {
                        if (this.phase !== "challenge") return;
                        if (value === TOTAL_COMBINATIONS) {
                            this.showExplanation();
                        } else {
                            feedbackText.setText(
                                value === 9
                                    ? "Quase! 3 + 3 + 3 = 9 soma as peças, mas aqui combinamos cada camisa com cada calça e cada calçado. Tente multiplicar!"
                                    : "Ainda não! Dica: multiplique as opções de camisa (3), calça (3) e calçado (3)."
                            );
                            this.tweens.add({
                                targets: btn,
                                x: btn.x + 5,
                                duration: 55,
                                yoyo: true,
                                repeat: 2
                            });
                        }
                    }
                });
                this.challengeContainer.add(btn);
            });

            this.tweens.add({
                targets: this.challengeContainer,
                alpha: 1,
                duration: 450,
                delay: 250
            });
        }

        showExplanation() {
            this.phase = "explanation";
            this.finished = true;
            this.exitButton.disableInteractive();

            this.tweens.add({
                targets: [this.challengeContainer, this.titleText, this.exitButton],
                alpha: 0,
                duration: 380,
                onComplete: () => {
                    if (this.challengeContainer) this.challengeContainer.setVisible(false);
                }
            });

            const heading = this.makeText(VIEW_WIDTH / 2, 52, "Parabéns!", {
                fontFamily: FONT_TITLE,
                fontSize: "22px",
                color: "#FFFFFF"
            }).setOrigin(0.5).setDepth(35).setAlpha(0);
            this.tweens.add({ targets: heading, alpha: 1, duration: 500, delay: 300 });

            const formulaBox = this.add.rectangle(VIEW_WIDTH / 2, 108, 452, 44, COLORS.darkBlue, 0.92)
                .setStrokeStyle(2, COLORS.gold)
                .setDepth(35)
                .setAlpha(0);
            const formulaText = this.makeText(VIEW_WIDTH / 2, 108, "3 × 3 × 3 = 27 looks", {
                fontFamily: FONT_TITLE,
                fontSize: "20px",
                color: "#FFD166"
            }).setOrigin(0.5).setDepth(36).setAlpha(0);
            this.tweens.add({
                targets: [formulaBox, formulaText],
                alpha: 1,
                duration: 550,
                delay: 550
            });

            const fullText = this.foundAll
                ? `${EXPLANATION_TEXT}\n\nVocê ainda descobriu todas as ${TOTAL_COMBINATIONS} combinações únicas!`
                : EXPLANATION_TEXT;

            const card=this.add.rectangle(272,222,452,152,COLORS.darkBlue,.94).setStrokeStyle(2,COLORS.pink).setDepth(34);
            const text=this.makeText(64,155,fullText,{fontFamily:FONT_TEXT2,fontSize:"13px",color:"#FFFFFF",align:"left",lineSpacing:3,wordWrap:{width:416}}).setOrigin(0,0).setDepth(35).setAlpha(0);
            if(text.height>132) text.setScale(132/text.height);
            const lastTween=this.tweens.add({targets:text,alpha:1,duration:500,delay:900});
            const firstDelay=900,buttonY=330;
            const showButton = () => {
                const next = this.makeButton(VIEW_WIDTH / 2, buttonY, "CONTINUAR", {
                    width: 160,
                    height: 42,
                    fontSize: "14px",
                    onClick: () => this.close(true)
                }).setDepth(36).setAlpha(0);
                this.tweens.add({ targets: next, alpha: 1, duration: 450 });
                this.input.keyboard.once("keydown-ENTER", () => this.close(true));
            };
            if (lastTween) lastTween.once("complete", showButton);
            else this.time.delayedCall(firstDelay, showButton);
        }

        update() {
            if (Phaser.Input.Keyboard.JustDown(this.keys.esc)) {
                this.close(this.finished);
            }
        }

        close(completed) {
            if (this.closing || window.SofiaTransitions.busy) return;
            this.closing = true;
            this.input.enabled = false;
            window.SofiaTransitions.minigame(this, () => {
                this.game.events.emit("minigame:closed", this.dataForMinigame.minigameId, completed);
            this.scene.stop();
            this.scene.resume("MainScene");
            });
        }
    }

    window.SofiaMiniUI.install(Minigame2Scene, ["showInstructions"]);
    window.MINIGAME_SCENES = window.MINIGAME_SCENES || [];
    window.MINIGAME_SCENES.push({ id: "look", key: SCENE_KEY, scene: Minigame2Scene });
})();
