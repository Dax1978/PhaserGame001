class PreloadScene extends Phaser.Scene {
    constructor() {
        super('PreloadScene');
    }

    preload() {
        // Для получения ширины и высоты сцены
        const { width, height } = this.scale;

        // Текст по центру экрана
        // .setOrigin(0.5) - говорит, что точка привязки текста в его середине (а не в начале)
        this.loadingText = this.add.text(width/2, height/2, 'Загрузка ...', {
            font: '24px Fira Sans',
            fill: '#ffffff'
        }).setOrigin(0.5);
    }

    create() {
        this.time.delayedCall(1000, () => {
            this.scene.start('MenuScene');
        });
    }
}

export default PreloadScene;