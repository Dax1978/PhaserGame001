import PreloadScene from '../scenes/PreloadScene.js';
import MenuScene from '../scenes/MenuScene.js';
import LevelScene01 from '../scenes/LevelScene01.js';
import LevelScene02 from '../scenes/LevelScene02.js';
import GameOverScene from '../scenes/GameOverScene.js';
import WinScene from '../scenes/WinScene.js';

// Обязательно! Без сцены ничего не запустится!
const config = {
    type: Phaser.AUTO,
    width: 700,
    height: 445,
    // backgroundColor: '1d1d1d',
    physics: {
        default: 'arcade',              // Включаем физику "arcade"
        arcade: {
            gravity: { y: 1000 },       // Глобальная гравитация по оси Y
            debug: false                // Если поставить true - будут показан контур тела и столкновения
        }
    },
    scene: [PreloadScene, MenuScene, LevelScene01, LevelScene02, GameOverScene, WinScene]
};

const game = new Phaser.Game(config);

function create() {
    
}