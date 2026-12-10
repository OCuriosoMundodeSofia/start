(() => {
    "use strict";

    // MINIGAME 3 — CLASSIFICAÇÃO DAS MISTURAS

    const VIEW_WIDTH = 17 * 32;
    const VIEW_HEIGHT = 12 * 32;
    const SCENE_KEY = "MiniGame_misturas";

    const COLORS = {
        blue: 0x2D3A9F,
        purple: 0x8E44AD,
        pink: 0xFFB7B2,
        white: 0xFFFFFF,
        green: 0x65C18C,
        red: 0xE66B6B,
        orange: 0xFF8C00
    };

    const BUTTON_KEY = "mixtures_botao";
    const BUTTON_PATH = "assets/sprites/puzzle/botao.png";
    const BUTTON_SLICE = 9;
    const BUTTON_TEXT_COLOR = "#3B0050";

    const FRAME_INNER = 22; // Alinhamento padrão da moldura

    const FONT_TITLE = '"Alagard", monospace';
    const FONT_TEXT1 = '"Pixelify Sans", monospace'; // Para botões, contadores e elementos curtos
    const FONT_TEXT2 = '"DM Sans", sans-serif';        // Apenas para textos longos (Instruções e Explicações)

    const QUESTIONS = [
        {
            name: "Café coado",
            image: "cafe",
            answer: "homogenea",
            explanation: "Parece uma coisa só! Depois de coado, a água e o café se misturam tão bem que você não consegue ver o pó separado."
        },
        {
            name: "Salada de frutas",
            image: "salada",
            answer: "heterogenea",
            explanation: "Dá para ver tudo separado! Você consegue enxergar cada pedaço de fruta diferente no pote."
        },
        {
            name: "Suco de laranja de caixinha",
            image: "suco",
            answer: "homogenea",
            explanation: "Os componentes do suco estão distribuídos uniformemente, sem partes que possam ser diferenciadas a olho nu. Por isso, é uma mistura homogênea."
        }
    ];

    class MixturesScene extends Phaser.Scene {
        constructor() {
            super({ key: SCENE_KEY });
        }

        init(data) {
            this.dataForMinigame = data || {};
            this.questionIndex = 0;
            this.score = 0;
            this.errors = 0;
            this.answered = false;
            this.closing = false;
        }

        preload() {
            this.load.image("mixtures_cafe", "assets/sprites/mixtures/cafe.png");
            this.load.image("mixtures_salada", "assets/sprites/mixtures/salada.png");
            this.load.image("mixtures_suco", "assets/sprites/mixtures/suco.png");
            this.load.image(BUTTON_KEY, BUTTON_PATH);
            this.load.image("mixtures_play", "assets/sprites/mixtures/play.png");
        }

        create() {
            this.input.enabled = true;
            const renderScale = window.ZOO_RENDER_SCALE || 1;
            this.cameras.main.setZoom(renderScale).centerOn(VIEW_WIDTH / 2, VIEW_HEIGHT / 2);

            this.keys = this.input.keyboard ? this.input.keyboard.addKeys({
                esc: Phaser.Input.Keyboard.KeyCodes.ESC
            }) : null;

            this.drawPicnicBackground();
            this.drawFrame();
            this.showInstructions();
        }

        update() {
            if (this.keys && Phaser.Input.Keyboard.JustDown(this.keys.esc)) {
                this.close(false);
            }
        }

        drawPicnicBackground() {
            // Desenha a toalha de piquenique quadriculada
            const graphics = this.add.graphics();
            graphics.fillStyle(0xE8D7B5, 1);
            graphics.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

            const cell = 24;
            for (let row = 0; row < Math.ceil(VIEW_HEIGHT / cell); row += 1) {
                for (let col = 0; col < Math.ceil(VIEW_WIDTH / cell); col += 1) {
                    const color = (row + col) % 2 === 0 ? 0xF7F0DD : 0xB85459;
                    graphics.fillStyle(color, 1);
                    graphics.fillRect(col * cell, row * cell, cell, cell);
                }
            }

            // Camada sutil de escurecimento para dar contraste aos elementos do jogo
            graphics.fillStyle(0x24316F, 0.35);
            graphics.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

            // Moldura externa temática
            this.add.rectangle(VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_WIDTH - 28, VIEW_HEIGHT - 28, COLORS.blue)
                .setStrokeStyle(4, COLORS.white);
            this.add.rectangle(VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_WIDTH - 44, VIEW_HEIGHT - 44, COLORS.purple, 0.65)
                .setStrokeStyle(2, COLORS.pink);
        }

        drawFrame() {
            // Botão fechar "X" posicionado no canto superior esquerdo
            this.exitButton = this.makeButton(FRAME_INNER + 6 + 17, FRAME_INNER + 6 + 17, "X", () => this.close(false), {
                width: 34,
                height: 34,
                fontSize: "16px"
            });
            this.exitButton.button.setDepth(100);
            this.exitButton.text.setDepth(101);
        }

        makeText(x, y, content, style = {}) {
            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(() => {
                    if (text && text.active) {
                        text.updateText();
                    }
                });
            }
            const displayScale = this.scale.displaySize.width / VIEW_WIDTH;
            const resolution = Math.min(4, Math.max(2,
                Math.ceil(displayScale * (window.devicePixelRatio || 1))));

            const text = this.add.text(x, y, content, window.SofiaMiniUI.style({
                fontFamily: FONT_TEXT2,
                fontSize: "12px",
                color: "#FFFFFF",
                align: "center",
                ...style
            })).setOrigin(0.5).setResolution(resolution);

            text.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);

            return text;
        }

        makeButton(x, y, label, onClick, { width, height = 40, fontSize = "11px", iconKey = null } = {}) {
            const text = this.makeText(0, 0, label, {
                fontFamily: FONT_TEXT1,
                fontSize,
                color: BUTTON_TEXT_COLOR
            }).setOrigin(0.5);

            const hasIcon = !!iconKey && this.textures.exists(iconKey);
            const w = Math.max(BUTTON_SLICE * 2, width || Math.ceil(text.width) + (hasIcon ? 50 : 40));
            const h = Math.max(BUTTON_SLICE * 2, height);

            let slice;
            if (this.textures.exists(BUTTON_KEY)) {
                slice = this.add.nineslice(0, 0, BUTTON_KEY, undefined, w, h,
                    BUTTON_SLICE, BUTTON_SLICE, BUTTON_SLICE, BUTTON_SLICE);
            } else {
                slice = this.add.rectangle(0, 0, w, h, 0x8E44AD, 1).setStrokeStyle(2, COLORS.white);
            }

            const children = [slice, text];
            let icon = null;
            if (hasIcon) {
                icon = this.add.image(-w / 2 + 20, 0, iconKey).setDisplaySize(16, 16).setOrigin(0.5);
                text.setX(10);
                children.push(icon);
            }

            const button = this.add.container(x, y, children).setSize(w, h);
            button.setInteractive({ useHandCursor: true });
            button.on("pointerdown", onClick);

            if (this.screenObjects) {
                this.screenObjects.push(button);
            }
            return { button, text, icon };
        }

        clearScreen() {
            if (this.screenObjects) {
                this.screenObjects.forEach((object) => object.destroy());
            }
            this.screenObjects = [];
        }

        keep(object) {
            this.screenObjects.push(object);
            return object;
        }

        showInstructions() {
            this.clearScreen();

            const title = this.makeText(VIEW_WIDTH / 2, 56, "CLASSIFICAÇÃO DAS MISTURAS", {
                fontFamily: FONT_TITLE,
                fontSize: "16px",
                color: "#FFFFFF"
            });
            this.keep(title);

            const rows = ["Olhe a imagem e toque em uma das opções lá embaixo.", "HOMOGÊNEA: parece ter só uma parte/camada.\nHETEROGÊNEA: dá pra ver duas ou mais partes/camadas.", "Depois de escolher, leia a dica. Para passar de fase, acerte tudo!"];
            rows.forEach((value, i) => {
                const y = 118 + i * 71;
                this.keep(this.add.rectangle(272, y, 452, 63, 0x24316F, .94).setStrokeStyle(2, COLORS.pink));
                this.keep(this.add.rectangle(80, y, 34, 34, 0x4A2066).setStrokeStyle(1, COLORS.pink));
                this.keep(this.makeText(80, y, String(i + 1), { fontFamily: FONT_TITLE, fontSize: "18px", color: "#FFD166" }));
                this.keep(this.makeText(108, y, value, { fontFamily: FONT_TEXT2, fontSize: "12px", lineSpacing: 2, wordWrap: { width: 371 }, align: "left" }).setOrigin(0, .5));
            });
            this.makeButton(VIEW_WIDTH / 2, 333, "COMEÇAR", () => {
                this.questionIndex = 0;
                this.score = 0;
                this.errors = 0;
                this.showQuestion();
            }, { width: 150, height: 42, iconKey: "mixtures_play" });
        }

        showQuestion() {
            this.clearScreen();
            this.answered = false;
            const question = QUESTIONS[this.questionIndex];

            this.keep(this.makeText(VIEW_WIDTH / 2, 46,
                `CLASSIFIQUE O ITEM  ${this.questionIndex + 1}/${QUESTIONS.length}`, {
                fontFamily: FONT_TITLE, fontSize: "16px", color: "#FFFFFF"
            }));

            // Card do item
            this.keep(this.add.rectangle(166, 213, 240, 254, 0x24316F, 0.92)
                .setStrokeStyle(2, COLORS.pink));
            this.addQuestionImage(question, 166, 176, 136);
            this.keep(this.add.rectangle(166, 262, 204, 1, COLORS.pink, 0.35));
            this.keep(this.makeText(64, 300, question.name, {
                fontFamily: FONT_TITLE, fontSize: "15px", color: "#FFFFFF",
                wordWrap: { width: 204 }
            }).setOrigin(0, 0.5).setAlign("left"));

            // placar
            this.keep(this.add.rectangle(399, 128, 198, 84, 0x24316F, 0.92)
                .setStrokeStyle(2, COLORS.pink));
            this.keep(this.makeText(318, 104, "PLACAR", {
                fontFamily: FONT_TEXT1, fontSize: "10px", color: "#FFB7B2"
            }).setOrigin(0, 0.5).setAlign("left"));
            this.keep(this.add.rectangle(399, 115, 162, 1, COLORS.pink, 0.3));

            this.keep(this.makeText(318, 131, "Acertos", {
                fontFamily: FONT_TEXT2, fontSize: "12px", color: "#FFFFFF"
            }).setOrigin(0, 0.5).setAlign("left"));
            this.keep(this.makeText(480, 131, String(this.score), {
                fontFamily: FONT_TEXT1, fontSize: "14px", color: "#8DFFB2"
            }).setOrigin(1, 0.5).setAlign("right"));

            this.keep(this.makeText(318, 152, "Erros", {
                fontFamily: FONT_TEXT2, fontSize: "12px", color: "#FFFFFF"
            }).setOrigin(0, 0.5).setAlign("left"));
            this.keep(this.makeText(480, 152, String(this.errors), {
                fontFamily: FONT_TEXT1, fontSize: "14px", color: "#FFAAAA"
            }).setOrigin(1, 0.5).setAlign("right"));

            // area dos botões
            this.keep(this.makeText(302, 214, "Escolha a classificação:", {
                fontFamily: FONT_TEXT1, fontSize: "11px", color: "#FFE7B5"
            }).setOrigin(0, 0.5).setAlign("left"));

            this.makeButton(399, 257, "HOMOGÊNEA", () => this.checkAnswer("homogenea"), { width: 198, height: 46, fontSize: "13px" });
            this.makeButton(399, 317, "HETEROGÊNEA", () => this.checkAnswer("heterogenea"), { width: 198, height: 46, fontSize: "13px" });
        }

        addQuestionImage(question, x, y, maxSize) {
            const imageKey = `mixtures_${question.image}`;
            if (this.textures.exists(imageKey)) {
                const image = this.add.image(x, y, imageKey).setDepth(10);
                image.setScale(Math.min(maxSize / image.width, maxSize / image.height));
                this.keep(image);
                return image;
            }
            const fallback = this.add.rectangle(x, y, maxSize * 0.8, maxSize * 0.8,
                0x8E44AD, 1).setStrokeStyle(2, COLORS.white);
            this.keep(fallback);
            this.keep(this.makeText(x, y, "ITEM", {
                fontFamily: FONT_TITLE, fontSize: "11px", color: "#FFFFFF"
            }));
            return fallback;
        }

        checkAnswer(answer) {
            if (this.answered) return;
            this.answered = true;

            const question = QUESTIONS[this.questionIndex];
            const correct = answer === question.answer;
            if (correct) this.score += 1;
            else this.errors += 1;

            this.showFeedback(correct, question.explanation);
        }

        showFeedback(correct, explanation) {
            const question = QUESTIONS[this.questionIndex];
            this.clearScreen();

            this.keep(this.makeText(VIEW_WIDTH / 2, 48, "EXPLICAÇÃO", {
                fontFamily: FONT_TITLE, fontSize: "16px", color: "#FFFFFF"
            }));

            this.keep(this.makeText(64, 76,
                correct ? "VOCÊ ACERTOU! +1 PONTO" : "RESPOSTA INCORRETA", {
                fontFamily: FONT_TEXT2, fontSize: "12px",
                color: correct ? "#8DFFB2" : "#FFAAAA"
            }).setOrigin(0, 0.5).setAlign("left"));

            this.keep(this.add.rectangle(272, 190, 452, 208, 0x24316F, 0.9)
                .setStrokeStyle(2, COLORS.pink));
            this.addQuestionImage(question, 130, 166, 112);

            this.keep(this.makeText(64, 251, question.name, {
                fontFamily: FONT_TITLE, fontSize: "11px", color: "#FFFFFF",
                wordWrap: { width: 134 }
            }).setOrigin(0, 0.5).setAlign("left"));



            this.keep(this.makeText(215, 122,
                question.answer === "homogenea" ? "HOMOGÊNEA" : "HETEROGÊNEA", {
                fontFamily: FONT_TITLE, fontSize: "13px",
                color: question.answer === "homogenea" ? "#A9E5FF" : "#FFD18A"
            }).setOrigin(0, 0.5).setAlign("left"));

            // Usando FONT_TEXT2 (DM Sans) para o texto explicativo longo
            this.keep(this.makeText(215, 185, explanation, {
                fontFamily: FONT_TEXT2, fontSize: "11px", lineSpacing: 4, wordWrap: { width: 266 }
            }).setOrigin(0, 0.5).setAlign("left"));

            const label = this.questionIndex === QUESTIONS.length - 1
                ? "VER RESULTADO" : "PRÓXIMO ITEM";

            this.makeButton(VIEW_WIDTH / 2, 337, label, () => {
                this.questionIndex += 1;
                if (this.questionIndex < QUESTIONS.length) this.showQuestion();
                else this.showResult();
            }, { width: 175, height: 42 });
        }

        showResult() {
            this.clearScreen();
            const allCorrect = this.errors === 0 && this.score === QUESTIONS.length;

            this.keep(this.makeText(VIEW_WIDTH / 2, 58,
                allCorrect ? "DESAFIO CONCLUÍDO!" : "QUASE LÁ!", {
                fontFamily: FONT_TITLE,
                fontSize: "20px",
                color: allCorrect ? "#8DFFB2" : "#FFB7B2"
            }));

            this.keep(this.add.rectangle(VIEW_WIDTH / 2, 190, 420, 170, 0x24316F, 0.9)
                .setStrokeStyle(2, allCorrect ? COLORS.green : COLORS.orange));

            this.keep(this.makeText(87, 135,
                `Pontuação: ${this.score}/${QUESTIONS.length}`, {
                fontFamily: FONT_TEXT2, fontSize: "16px", color: "#FFFFFF"
            }).setOrigin(0, 0.5).setAlign("left"));

            // Usando FONT_TEXT2 (DM Sans) para a mensagem descritiva do resultado
            this.keep(this.makeText(87, 205,
                allCorrect
                    ? "Você classificou todos os itens corretamente!\nA história pode continuar."
                    : "Você precisa acertar todos os itens para avançar.\nTente novamente e revise as explicações!", {
                fontFamily: FONT_TEXT2,
                fontSize: "11px",
                lineSpacing: 5,
                wordWrap: { width: 370 }
            }).setOrigin(0, 0.5).setAlign("left"));

            if (allCorrect) {
                this.makeButton(VIEW_WIDTH / 2, 322, "CONTINUAR", () => this.close(true), { width: 160, height: 42 });
            } else {
                this.makeButton(175, 322, "TENTAR NOVAMENTE", () => {
                    this.questionIndex = 0;
                    this.score = 0;
                    this.errors = 0;
                    this.showQuestion();
                }, { width: 180, height: 42 });

                this.makeButton(390, 322, "SAIR", () => this.close(false), { width: 100, height: 42 });
            }
        }

        close(completed) {
            if (this.closing || window.SofiaTransitions.busy) return;
            this.closing = true;
            this.input.enabled = false;
            window.SofiaTransitions.minigame(this, () => {
                this.game.events.emit("minigame:closed", "mixtures", completed);
                this.scene.stop();
                this.scene.resume("MainScene");
            });
        }
    }

    window.SofiaMiniUI.install(MixturesScene, ['showInstructions', 'showQuestion', 'showFeedback', 'showResult']);
    window.MINIGAME_SCENES = window.MINIGAME_SCENES || [];
    const alreadyRegistered = window.MINIGAME_SCENES.some((item) => item.id === "mixtures");
    if (!alreadyRegistered) {
        window.MINIGAME_SCENES.push({
            id: "mixtures",
            key: SCENE_KEY,
            scene: MixturesScene
        });
    }
})();