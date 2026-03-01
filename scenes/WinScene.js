class WinScene extends Phaser.Scene {
    constructor() {
        super('WinScene');
    }

    // preload() {
    //     // Для получения ширины и высоты сцены
    //     const { width, height } = this.scale;

    //     // Текст по центру экрана
    //     // .setOrigin(0.5) - говорит, что точка привязки текста в его середине (а не в начале)
    //     this.loadingText = this.add.text(width/2, height/2, 'Загрузка ...', {
    //         font: '24px Fira Sans',
    //         fill: '#ffffff'
    //     }).setOrigin(0.5);
    // }

    create(data) {
        const { width, height } = this.scale;

        this.add.text(width / 2, height / 2, 'Победа!', {
            fontSize: '30px',
            fill: '#ffffff'
        }).setOrigin(0.5);

        this.add.text(width / 2, height / 2 + 50, `Монет собрано: ${data.score}`, {
            fontSize: '24px',
            fill: '#ffffff'
        }).setOrigin(0.5);

        const nextLevelBtn = this.add.text(width/2, height/2 + 100, 'ИГРАТЬ ДАЛЕЕ', {
            font: '24px Fira Sans',
            fill: '#ffffff',
            backgroundColor: '#009358',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });
        nextLevelBtn.on('pointerdown', () => {
            this.scene.start('LevelScene02');
        });
    }
}

export default WinScene;