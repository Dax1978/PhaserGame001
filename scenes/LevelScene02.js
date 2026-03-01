class LevelScene02 extends Phaser.Scene {
    constructor() {
        super('LevelScene02');
        this.player = null;             // Переменная в конструкторе -> она глобальная для всего класса
        this.cursors = null;
    }

    preload() {
        // Background
        this.load.image('bg_2', 'assets/images/bg-2.png');
        // Ground
        this.load.image('ground', 'assets/images/ground.png');
        // Coin
        this.load.image('coin', 'assets/images/coin.png');
        // Player
        this.load.spritesheet('player', 'assets/images/player/player.png', {
            frameWidth: 136,
            frameHeight: 140
        });
        // Enemy
        this.load.spritesheet('enemy', 'assets/images/player/enemy.png', {
            frameWidth: 79,
            frameHeight: 110
        });
        this.load.audio('soundJump', 'assets/sounds/basic-retro-jump.wav');
        this.load.audio('soundCoin', 'assets/sounds/take-coin.wav');
        this.load.audio('soundEnemyDying', 'assets/sounds/enemy-dying.wav');
    }

    create() {
        // const { width, height } = this.scale;
        
        // background
        // this.background = this.add.tileSprite(
        //     0, 0,                   // позиция x, y
        //     this.scale.width,       // ширина (весь экран)
        //     this.scale.height,      // высота (весь экран)
        //     'bg_1'                  // ключ длинной картинки
        // ).setOrigin(0, 0);          // привязка к левому верхнему углу
        // // Устанавливаем фиксированную позицию относительно камеры
        // this.background.setScrollFactor(0);
        this.add.image(2000, 222, 'bg_2');

        // ground
        // for (let i = 0; i < 35; i++) {
        //     const x = i * 120 - 60;
        //     this.add.image(x, 360, 'ground')
        //         .setOrigin(0, 0).setDepth(10);
        // }
        const platforms = this.physics.add.staticGroup();
        // for (let x = 0; x < 4000; x += 120) {
        //     platforms.create(x, 380, 'ground').setScale(1).refreshBody();
        // }
        const levelMap = [
            // Прямая дорога в начале
            { x: 0,    y: 380 }, { x: 120,  y: 380 }, { x: 240,  y: 380 }, { x: 360,  y: 380 },
            // Подъем по платформам
            { x: 480,  y: 320 }, { x: 600,  y: 260 }, { x: 720,  y: 200 },
            // Резкое падение вниз
            { x: 840,  y: 380 }, { x: 960,  y: 380 }, { x: 1080, y: 300 },
            // Прыжковая секция
            { x: 1200, y: 300 }, { x: 1320, y: 220 }, { x: 1440, y: 300 }, { x: 1560, y: 380 },
            // Прямая дорога снова
            { x: 1680, y: 380 }, { x: 1800, y: 380 }, { x: 1920, y: 380 }, { x: 2040, y: 380 },
            // Башенка вверх
            { x: 2160, y: 300 }, { x: 2280, y: 240 }, { x: 2400, y: 180 },
            // Прыжковая лестница вниз
            { x: 2520, y: 240 }, { x: 2640, y: 300 }, { x: 2760, y: 360 }, { x: 2880, y: 300 },
            // Длинный отрезок
            { x: 3000, y: 380 }, { x: 3120, y: 380 }, { x: 3240, y: 380 }, { x: 3360, y: 380 },
            // Небольшие ступеньки
            { x: 3480, y: 340 }, { x: 3600, y: 300 }, { x: 3720, y: 260 }, { x: 3840, y: 220 }, { x: 3960, y: 180 }, 
        ];
        levelMap.forEach(pos => platforms.create(pos.x, pos.y, 'ground'));
        platforms.children.iterate(child => child.setScale(1).refreshBody());

        // player
        this.player = this.physics.add.sprite(100, 290, 'player').setOrigin(0.5);
        // this.player.setGravityY(1000);                                                  // Сила гравитации
        // this.physics.setBounce(0.1);                                                    // Отскок
        this.player.setCollideWorldBounds(true);                                        // Игрок не вылетит за края
        this.physics.add.collider(this.player, platforms);                              // Столкновение с платформами
        this.anims.create({
            key: 'walk',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 4 }),
            frameRate: 10,
            repeat: -1              // В принципе здесь что 0 что -1 все катит
        });
        this.anims.create({
            key: 'jump',
            frames: this.anims.generateFrameNumbers('player', { start: 5, end: 9 }),
            frameRate: 10,
            repeat: 0              // В принципе здесь что 0 что -1 все катит
        });
        this.anims.create({
            key: 'idle',
            frames: this.anims.generateFrameNumbers('player', { start: 10, end: 14 }),
            frameRate: 6,
            repeat: 0
        });
        this.player.anims.play('idle', true);
        // this.input.keyboard.on('keydown-RIGHT', () => {
        //     const maxX = this.scale.width - this.player.width / 2 + 10;
        //     if (this.player.x + 10 <= maxX) {
        //         this.player.x += 10;
        //         this.player.setFlipX(false);
        //         this.player.anims.play('walk', true);
        //     }            
        // });
        // this.input.keyboard.on('keydown-LEFT', () => {
        //     const minX =  this.player.width / 2 - 10;
        //     if (this.player.x - 10 >= minX) {
        //         this.player.x -= 10;
        //         this.player.setFlipX(true);
        //         this.player.anims.play('walk', true);
        //     }
        // });
        // Что бы заканчивалось движение на 0 кадре при анимации
        // this.cat.on('animationcomplete', () => {
        //     this.player.setFrame(0);
        // });

        // Enemy
        this.enemy = this.physics.add.sprite(1020, 320, 'enemy').setOrigin(0.5).setImmovable(true);
        // setImmovable(true) - чтобы не сдвигался, при прыжке на него
        this.enemy.body.allowGravity = false;                   // Отключил гравитацию у врага
        this.physics.add.collider(this.enemy, platforms);
        this.physics.add.overlap(this.player, this.enemy, this.handleEnemyCollision, null, this);
        this.anims.create({
            key: 'idleGoblin',
            frames: this.anims.generateFrameNumbers('enemy', { start: 0, end: 17 }),
            frameRate: 15,
            repeat: -1              // В принципе здесь что 0 что -1 все катит
        });
        this.anims.create({
            key: 'dyingGoblin',
            frames: this.anims.generateFrameNumbers('enemy', { start: 18, end: 23 }),
            frameRate: 15,
            repeat: 0               // Количество повторений анимации НОЛЬ!
        });
        this.enemy.anims.play('idleGoblin', true);

        // Камера, следящая за игроком
        this.cameras.main.setBounds(0, 0, 4000, 400);
        // Граница мира
        this.physics.world.setBounds(0, 0, 4000, 400);
        // Прикрепить камеру к персонажу
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
        // Клавиши
        this.cursors = this.input.keyboard.createCursorKeys();
        // Счет
        this.score = 0;
        this.scoreText = this.add.text(16, 16, 'Счет: 0', {
            fontSize: '24px',
            fill: '#ffffff'
        }).setScrollFactor(0);
        // setScrollFactor(0) - закрепляет текст на экране. Как бы не смещалась камера, текст остается относительно окна

        this.coins = this.physics.add.group({
            key: 'coin',
            repeat: 10,
            setXY: { x: 300, y: 0, stepX: 300 }
        });
        this.coins.children.iterate((child) => {
            child.setBounceY(Phaser.Math.FloatBetween(0.2, 0.5));
        });
        // Взаимодействие монет и персонажа
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);
        // Чтобы монеты упирались в ground
        this.physics.add.collider(this.coins, platforms);

        const restartBtn = this.add.text(653, 20, 'МЕНЮ', {
            font: '14px Fira Sans',
            fill: '#ffffff',
            backgroundColor: '#333333',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true }).setScrollFactor(0);
        restartBtn.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });

        this.soundJump = this.sound.add('soundJump', {
            volume: 0.7,
            // loop: true
        });
        this.soundCoin = this.sound.add('soundCoin');
        this.soundEnemyDying = this.sound.add('soundEnemyDying');
    }

    update() {
        // Сдвигаем фон влево со скоростью 2 пикселя за кадр
        // this.background.tilePositionX += 2;        
        // Или сдвигаем в зависимости от движения игрока
        // this.background.tilePositionX += this.playerSpeed;
        const player = this.player;
        const cursors = this.cursors;
        if (!player || !cursors) return;            // Проверка существования игрока и курсоров

        player.setVelocityX(0);

        if (cursors.left.isDown) {
            player.setVelocityX(-200);
            if (player.body.blocked.down) {
                player.anims.play('walk', true);
            }            
            player.flipX = true;
        } else if (cursors.right.isDown) {
            player.setVelocityX(200);
            if (player.body.blocked.down) {
                player.anims.play('walk', true);
            }
            player.flipX = false;
        } else {
            if (player.body.blocked.down) {
                // player.anims.stop();
                // player.setFrame(0);
                player.anims.play('idle', true);
            }
        }

        if (cursors.up.isDown && player.body.blocked.down) {
            // && player.body.blocked.down - блокирует эффект постоянного нажатия вверх
            player.setVelocityY(-500);
            player.anims.play('jump', true);
            this.soundJump.play();
        }

        if (!this.levelEnded && this.player.x >= 3900) {
            this.levelEnded = true;
            let remainingCoins = this.coins.countActive(true);
            console.log('Конец уровня! Осталось монет:', remainingCoins);

            if (remainingCoins === 0) {
                this.scene.start('WinScene', {score: this.score});
            } else {
                this.scene.start('GameOverScene');
            }
        }
    }

    collectCoin(player, coin) {
        coin.disableBody(true, true);
        this.score += 1;
        this.scoreText.setText('Счет: ' + this.score);
        this.soundCoin.play();

        // // Если собраны все монеты
        // if (this.coins.countActive(true) === 0) {
        //     this.scene.start('WinScene');
        // }
    }

    handleEnemyCollision(player, enemy) {
        const isAttacking = player.body.velocity.y > 0 && player.y < enemy.y;
        if (isAttacking) {
            this.enemy.anims.play('dyingGoblin', false);
            this.soundEnemyDying.play();
            // this.enemy.once(Phaser.Animations.Events.SPRITE_ANIMATION_COMPLETE, () => {
            //     console.log('ENEMY!')
            //     this.enemy.destroy();
            // });
            // this.enemy.once('animationcomplete', () => {
            //     // console.log('ENEMY!')
            //     this.enemy.destroy();
            // });
            // enemy.disableBody(true, true);
            player.setVelocityY(-300);
            enemy.on('animationcomplete', function(animation) {
                if (animation.key === 'dyingGoblin') {
                    enemy.disableBody(true, true);
                }
            }, this);
        } else {
            console.log('Игрок не задел врага!');
        }
    }
}

export default LevelScene02;

// function hitBox(player, box) {
//   box.play('breakBox', false)
//   box.once('animationcomplete', () => {
//     console.log('animationcomplete')
//     box.destroy()
//   })
// }