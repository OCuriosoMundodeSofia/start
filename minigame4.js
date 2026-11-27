class C1 extends Phaser.Scene {

    constructor() {
        super({ key: 'Menu' });
    }

    preload() {
        this.load.image('botao', 'assets/botao.png');
    }

    create() {

        const largura = this.scale.width;
        const altura = this.scale.height;

        this.add.text(largura / 2, 200, 'Descobrindo os Animais', {
            fontFamily: 'Alagard',
            fontSize: '80px',
            color: '#FF8C00'
        }).setOrigin(0.5);

        this.botao = this.add.image(largura / 2, 700, 'botao');

        const escala = Math.min(
            300 / this.botao.width,
            300 / this.botao.height
        );

        this.botao.setScale(escala);
        this.botao.setInteractive({ useHandCursor: true });

        this.textoBotao = this.add.text(largura / 2, 700, 'Começar', {
            fontFamily: 'Pixelify Sans',
            fontSize: '50px',
            color: '#FFFFFF'
        }).setOrigin(0.5);

        // Animação ao passar o mouse
        this.botao.on('pointerover', () => {

            this.tweens.add({
                targets: this.botao,
                scale: escala * 1.15,
                duration: 200,
                ease: 'Back.Out'
            });

            this.tweens.add({
                targets: this.textoBotao,
                scale: 1.15,
                duration: 200,
                ease: 'Back.Out'
            });

        });

        // Animação ao retirar o mouse
        this.botao.on('pointerout', () => {

            this.tweens.add({
                targets: this.botao,
                scale: escala,
                duration: 200,
                ease: 'Back.Out'
            });

            this.tweens.add({
                targets: this.textoBotao,
                scale: 1,
                duration: 200,
                ease: 'Back.Out'
            });

        });

        // Ir para a tela de explicação
        this.botao.on('pointerdown', () => {
            this.scene.start('explicacao');
        });

    }
}

class C2 extends Phaser.Scene {

    constructor() {
        super({ key: 'explicacao' });
    }

    preload() {
        this.load.image('botao', 'assets/botao.png');
    }

    create() {

        const largura = this.scale.width;
        const altura = this.scale.height;

        this.add.text(largura / 2, 200, 'Como jogar?', {
            fontFamily: 'Alagard',
            fontSize: '80px',
            color: '#FF8C00'
        }).setOrigin(0.5);

        this.add.text(largura / 2, 400,
            'Descubra os animais através das pistas e\n' +
            'identifique a qual grupo de vertebrados\n' +
            'eles pertencem.',
            {
                fontFamily: 'Alagard',
                fontSize: '40px',
                color: '#FFFFFF',
                align: 'center',
                lineSpacing: 15
            }
        ).setOrigin(0.5);

        this.botao = this.add.image(largura / 2, 700, 'botao');

        const escala = Math.min(
            300 / this.botao.width,
            300 / this.botao.height
        );

        this.botao.setScale(escala);
        this.botao.setInteractive({ useHandCursor: true });

        this.textoBotao = this.add.text(largura / 2, 700, 'Começar', {
            fontFamily: 'Pixelify Sans',
            fontSize: '50px',
            color: '#FFFFFF'
        }).setOrigin(0.5);

        // Animação ao passar o mouse
        this.botao.on('pointerover', () => {

            this.tweens.add({
                targets: this.botao,
                scale: escala * 1.15,
                duration: 200,
                ease: 'Back.Out'
            });

            this.tweens.add({
                targets: this.textoBotao,
                scale: 1.15,
                duration: 200,
                ease: 'Back.Out'
            });

        });

        // Animação ao retirar o mouse
        this.botao.on('pointerout', () => {

            this.tweens.add({
                targets: this.botao,
                scale: escala,
                duration: 200,
                ease: 'Back.Out'
            });

            this.tweens.add({
                targets: this.textoBotao,
                scale: 1,
                duration: 200,
                ease: 'Back.Out'
            });

        });

        // Iniciar o minigame
        this.botao.on('pointerdown', () => {
            this.scene.start('desafio');
        });

    }
}

class C3 extends Phaser.Scene {

    constructor() {
        super({ key: 'desafio' });
    }

    preload() {

        this.load.image('botao', 'assets/botao.png');

        // Imagens dos animais
        // Os nomes internos ficam sem acentos
        this.load.image('girafa', 'assets/girafa.jpg');
        this.load.image('leao', 'assets/leão.jpg');
        this.load.image('jacare', 'assets/jacaré.jpg');
        this.load.image('papagaio', 'assets/papagaio.jpg');

    }

    create() {

        const largura = this.scale.width;

        // Lista de animais
        this.perguntas = [

            {
                nome: 'Girafa',

                pistas: 'Sou um mamífero.\nTenho um pescoço muito comprido.\nMeu corpo possui manchas e quatro patas.',

                opcoes: ['Girafa', 'Leão', 'Jacaré', 'Papagaio'],

                resposta: 'Girafa',

                grupo: 'Mamíferos',

                explicacao: 'A girafa é um mamífero.\nEla possui pelos, respira pelos pulmões\ne alimenta seus filhotes com leite.'
            },

            {
                nome: 'Jacaré',

                pistas: 'Tenho escamas.\nVivo próximo à água.\nSou um réptil e gosto de tomar sol.',

                opcoes: ['Papagaio', 'Girafa', 'Jacaré', 'Leão'],

                resposta: 'Jacaré',

                grupo: 'Répteis',

                explicacao: 'O jacaré é um réptil.\nPossui escamas, respira pelos pulmões\ne é um animal ectotérmico.'
            },

            {
                nome: 'Papagaio',

                pistas: 'Tenho penas e um bico.\nConsigo voar.\nSou um animal que põe ovos.',

                opcoes: ['Leão', 'Papagaio', 'Jacaré', 'Girafa'],

                resposta: 'Papagaio',

                grupo: 'Aves',

                explicacao: 'O papagaio é uma ave.\nPossui penas, bico, asas e se reproduz\npor meio de ovos.'
            },

            {
                nome: 'Leão',

                pistas: 'Sou um mamífero.\nTenho uma juba.\nSou conhecido como o rei da selva.',

                opcoes: ['Jacaré', 'Girafa', 'Leão', 'Papagaio'],

                resposta: 'Leão',

                grupo: 'Mamíferos',

                explicacao: 'O leão é um mamífero.\nPossui pelos, respira pelos pulmões\ne seus filhotes mamam quando pequenos.'
            }

        ];

        // Começo
        this.i = 0;

        // Título
        this.titulo = this.add.text(largura / 2, 100, 'Descubra o animal!', {
            fontFamily: 'Alagard',
            fontSize: '70px',
            color: '#FF8C00'
        }).setOrigin(0.5);

        // Painel das pistas
        this.painel = this.add.rectangle(
            largura / 2, 350, 900, 300, 0x24316F, 1
        );

        this.painel.setStrokeStyle(3, 0xFF8C00);

        // Texto das pistas
        this.textoPistas = this.add.text(largura / 2, 350, '', {
            fontFamily: 'Alagard',
            fontSize: '35px',
            color: '#FFFFFF',
            align: 'center',
            lineSpacing: 15
        }).setOrigin(0.5);

        // Texto do resultado
        this.resultado = this.add.text(largura / 2, 800, '', {
            fontFamily: 'Alagard',
            fontSize: '35px',
            color: '#FFFFFF',
            align: 'center'
        }).setOrigin(0.5);

        // posição das imagens
        this.animais = [];

        this.posicoes = [
            [350, 575],
            [850, 575],
            [350, 745],
            [850, 745]
        ];

        // Cria os animais e seus nomes
        for (let j = 0; j < 4; j++) {

            this.animais[j] = this.add.image(
                this.posicoes[j][0],
                this.posicoes[j][1],
                'girafa'
            );

            // Padroniza as imagens sem distorcer
            let escala = Math.min(
                180 / this.animais[j].width,
                130 / this.animais[j].height
            );

            this.animais[j].setScale(escala);

            this.animais[j].setInteractive({
                useHandCursor: true
            });

            // Nome do animal
            this.animais[j].nome = this.add.text(
                this.posicoes[j][0],
                this.posicoes[j][1] + 80,
                '',
                {
                    fontFamily: 'Alagard',
                    fontSize: '35px',
                    color: '#FFFFFF'
                }
            ).setOrigin(0.5);

        }

        // Botão para continuar
        this.botao = this.add.image(largura / 2, 800, 'botao');

        const escala = Math.min(
            300 / this.botao.width,
            300 / this.botao.height
        );

        this.botao.setScale(escala);
        this.botao.setVisible(false);
        this.botao.setInteractive({ useHandCursor: true });

        this.textoBotao = this.add.text(
            largura / 2, 800, 'Próximo animal',
            {
                fontFamily: 'Pixelify Sans',
                fontSize: '40px',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5);

        this.textoBotao.setVisible(false);

        // Clique para ir para o próximo animal
        this.botao.on('pointerdown', () => {

            this.i++;

            if (this.i < this.perguntas.length) {

                this.mostrarPergunta();

            } else {

                // tela de resultados
                this.scene.start('final');

            }

        });

        // Mostrar a primeira pergunta
        this.mostrarPergunta();

    }


    mostrarPergunta() {

        // Pega os dados do animal atual
        let pergunta = this.perguntas[this.i];

        // Mostra as pistas
        this.textoPistas.setText(pergunta.pistas);

        // Esconde a mensagem anterior
        this.resultado.setText('');

        // Esconde o botão
        this.botao.setVisible(false);
        this.textoBotao.setVisible(false);

        // Atualiza os quatro animais
        for (let j = 0; j < 4; j++) {

            this.animais[j].setVisible(true);
            this.animais[j].nome.setVisible(true);

            // Identifica a imagem correspondente
            let imagem = pergunta.opcoes[j].toLowerCase();

            // Corrige os nomes com acento
            if (imagem == 'jacaré') {
                imagem = 'jacare';
            }

            if (imagem == 'leão') {
                imagem = 'leao';
            }

            // Atualiza a imagem
            this.animais[j].setTexture(imagem);

            // Redimensiona mantendo a proporção
            let escala = Math.min(
                180 / this.animais[j].width,
                130 / this.animais[j].height
            );

            this.animais[j].setScale(escala);

            // Atualiza o nome do animal
            this.animais[j].nome.setText(
                pergunta.opcoes[j]
            );

            //animais visíveis e clicáveis
            this.animais[j].setVisible(true);

            this.animais[j].setInteractive({
                useHandCursor: true
            });

            // Remove o clique anterior
            this.animais[j].removeAllListeners('pointerdown');

            // Clique no animal
            this.animais[j].on('pointerdown', () => {

                if (this.animais[j].nome.text == pergunta.resposta) {

                    this.resultado.setPosition(this.scale.width / 2, 600);

                    this.resultado.setText(
                        'Você acertou!\n\n' + pergunta.explicacao
                    );

                    this.resultado.setColor('#00FF00');

                    this.botao.setVisible(true);
                    this.textoBotao.setVisible(true);

                    for (let k = 0; k < 4; k++) {

                        this.animais[k].setVisible(false);

                        this.animais[k].nome.setVisible(false);

                    }

                } else {

                    this.resultado.setPosition(this.scale.width / 2, 860);

                    this.resultado.setText('Resposta incorreta! Tente novamente.');

                    this.resultado.setColor('#FF0000');

                }

            });

        }

    }

}

class C4 extends Phaser.Scene {

    constructor() {
        super({ key: 'final' });
    }

    preload() {
        this.load.image('botao', 'assets/botao.png');
    }

    create() {

        const largura = this.scale.width;
        const altura = this.scale.height;

        // Título
        this.add.text(largura / 2, 200, 'Parabéns!', {
            fontFamily: 'Alagard',
            fontSize: '80px',
            color: '#FF8C00'
        }).setOrigin(0.5);

        // Mensagem final
        this.add.text(largura / 2, 400,
            'Você concluiu o desafio!\n\nAgora você conhece um pouco mais\nsobre os animais vertebrados.',
            {
                fontFamily: 'Pixelify Sans',
                fontSize: '40px',
                color: '#FFFFFF',
                align: 'center',
                lineSpacing: 15
            }
        ).setOrigin(0.5);

        // Botão voltar ao menu
        this.botao = this.add.image(largura / 2, 700, 'botao');

        let escala = Math.min(
            300 / this.botao.width,
            300 / this.botao.height
        );

        this.botao.setScale(escala);

        this.botao.setInteractive({ useHandCursor: true });

        this.textoBotao = this.add.text(
            largura / 2,
            700,
            'Voltar ao menu',
            {
                fontFamily: 'Pixelify Sans',
                fontSize: '40px',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5);

        // Efeito ao passar o mouse
        this.botao.on('pointerover', () => {
            this.tweens.add({
                targets: [this.botao, this.textoBotao],
                scale: escala * 1.1,
                duration: 150
            });
        });

        this.botao.on('pointerout', () => {
            this.tweens.add({
                targets: [this.botao, this.textoBotao],
                scale: escala,
                duration: 150
            });
        });

        // Voltar ao menu
        this.botao.on('pointerdown', () => {
            this.scene.start('Menu');
        });

    }
}


var config = {

    type: Phaser.AUTO,

    width: 1200,
    height: 900,

    parent: 'game-container',

    backgroundColor: '#2D3A8F',

    scale: {
        mode: Phaser.Scale.NONE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    scene: [C1, C2, C3, C4]

};

var game = new Phaser.Game(config);
