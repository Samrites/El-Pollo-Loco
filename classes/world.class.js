class World {
    character = new Character();

    enemies = [
        new Chicken(),
        new Chicken(),
        new Chicken(),
        new SmallChicken(900),
        new SmallChicken(1300),
        new Endboss()
    ];

    clouds = [
        new Cloud(0),
        new Cloud(720),
        new Cloud(1440),
        new Cloud(2160)
    ];

    coins = [
        new Coin(280, 280),
        new Coin(700, 250),
        new Coin(1100, 200),
        new Coin(1500, 250),
        new Coin(1850, 200)
    ];

    bottles = [
        new Bottle(400, 340),
        new Bottle(800, 340),
        new Bottle(1200, 340),
        new Bottle(1600, 340),
        new Bottle(1950, 340)
    ];

    throwableObjects = [];

    backgroundObjects = [
        new BackgroundObject(
            'img/5_background/layers/air.png',
            -719
        ),
        new BackgroundObject(
            'img/5_background/layers/3_third_layer/1.png',
            -719
        ),
        new BackgroundObject(
            'img/5_background/layers/2_second_layer/1.png',
            -719
        ),
        new BackgroundObject(
            'img/5_background/layers/1_first_layer/1.png',
            -719
        ),

        new BackgroundObject(
            'img/5_background/layers/air.png',
            0
        ),
        new BackgroundObject(
            'img/5_background/layers/3_third_layer/2.png',
            0
        ),
        new BackgroundObject(
            'img/5_background/layers/2_second_layer/2.png',
            0
        ),
        new BackgroundObject(
            'img/5_background/layers/1_first_layer/2.png',
            0
        ),

        new BackgroundObject(
            'img/5_background/layers/air.png',
            719
        ),
        new BackgroundObject(
            'img/5_background/layers/3_third_layer/1.png',
            719
        ),
        new BackgroundObject(
            'img/5_background/layers/2_second_layer/1.png',
            719
        ),
        new BackgroundObject(
            'img/5_background/layers/1_first_layer/1.png',
            719
        ),

        new BackgroundObject(
            'img/5_background/layers/air.png',
            719 * 2
        ),
        new BackgroundObject(
            'img/5_background/layers/3_third_layer/2.png',
            719 * 2
        ),
        new BackgroundObject(
            'img/5_background/layers/2_second_layer/2.png',
            719 * 2
        ),
        new BackgroundObject(
            'img/5_background/layers/1_first_layer/2.png',
            719 * 2
        ),

        new BackgroundObject(
            'img/5_background/layers/air.png',
            719 * 3
        ),
        new BackgroundObject(
            'img/5_background/layers/3_third_layer/1.png',
            719 * 3
        ),
        new BackgroundObject(
            'img/5_background/layers/2_second_layer/1.png',
            719 * 3
        ),
        new BackgroundObject(
            'img/5_background/layers/1_first_layer/1.png',
            719 * 3
        )
    ];

    canvas;
    ctx;
    keyboard;
    gameInterval;

    healthBar;
    coinBar;
    bottleBar;
    bossBar;

    camera_x = 0;
    level_end_x = 2200;

    coinCount = 0;
    bottleCount = 0;

    maxCoins = 5;
    maxBottles = 5;
    maxBossEnergy = 3;

    lastCharacterHit = 0;
    characterHitCooldown = 1000;

    canThrow = true;
    gameEnded = false;
    stopDrawing = false;

    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.keyboard = keyboard;

        this.createStatusBars();
        this.connectCharacterToWorld();
        this.run();
        this.draw();
    }

    createStatusBars() {
        this.healthBar = new StatusBar(
            'health',
            20,
            0,
            100
        );

        this.coinBar = new StatusBar(
            'coin',
            20,
            45,
            0
        );

        this.bottleBar = new StatusBar(
            'bottle',
            20,
            90,
            0
        );

        this.bossBar = new StatusBar(
            'health',
            500,
            0,
            100
        );
    }

    connectCharacterToWorld() {
        this.character.world = this;
    }

    run() {
        this.gameInterval = setInterval(() => {
            if (this.gameEnded) {
                return;
            }

            this.checkCollectableObjects();
            this.checkThrowObjects();
            this.checkThrowableCollisions();
            this.checkEnemyCollisions();
            this.removeFinishedObjects();
        }, 1000 / 60);
    }

    checkCollectableObjects() {
        this.checkCoinCollisions();
        this.checkBottleCollisions();
    }

    checkThrowableCollisions() {
        this.checkBottleEnemyCollisions();
        this.checkBottleBossCollisions();
    }

    checkEnemyCollisions() {
        this.checkJumpOnEnemies();
        this.checkCharacterEnemyCollisions();
        this.checkCharacterBossCollision();
    }

    removeFinishedObjects() {
        this.removeDeadEnemies();
        this.removeFinishedBottles();
    }

    stop() {
        this.gameEnded = true;
        this.stopDrawing = true;

        this.stopGameInterval();
        this.stopAllGameObjects();
    }

    stopGameInterval() {
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
            this.gameInterval = null;
        }
    }

    stopAllGameObjects() {
        this.stopObject(this.character);
        this.stopObjects(this.enemies);
        this.stopObjects(this.clouds);
        this.stopObjects(this.throwableObjects);
    }

    stopObjects(objects) {
        objects.forEach((object) => {
            this.stopObject(object);
        });
    }

    stopObject(object) {
        if (
            object &&
            typeof object.stop === 'function'
        ) {
            object.stop();
        }
    }

    checkCoinCollisions() {
        this.coins = this.coins.filter((coin) => {
            if (!this.isColliding(this.character, coin)) {
                return true;
            }

            this.coinCount++;
            this.updateCoinBar();

            return false;
        });
    }

    checkBottleCollisions() {
        this.bottles = this.bottles.filter((bottle) => {
            if (!this.isColliding(this.character, bottle)) {
                return true;
            }

            this.bottleCount++;
            this.updateBottleBar();

            return false;
        });
    }

    checkThrowObjects() {
        if (this.canCreateThrowableBottle()) {
            this.createThrowableBottle();
        }

        if (!this.keyboard.D) {
            this.canThrow = true;
        }
    }

    canCreateThrowableBottle() {
        return (
            this.keyboard.D &&
            this.canThrow &&
            this.bottleCount > 0 &&
            !this.character.isDead()
        );
    }

    createThrowableBottle() {
        const bottle = new ThrowableObject(
            this.character.x + 70,
            this.character.y + 80
        );

        this.throwableObjects.push(bottle);

        this.bottleCount--;
        this.updateBottleBar();
        this.canThrow = false;
    }

    checkBottleEnemyCollisions() {
        this.throwableObjects.forEach((bottle) => {
            if (bottle.hitProcessed) {
                return;
            }

            const enemy = this.findHitNormalEnemy(bottle);

            if (!enemy) {
                return;
            }

            enemy.die();
            this.startBottleSplash(bottle);
        });
    }

    findHitNormalEnemy(bottle) {
        return this.enemies.find((enemy) => {
            return (
                this.isNormalEnemy(enemy) &&
                !enemy.isDead &&
                this.isColliding(bottle, enemy)
            );
        });
    }

    checkBottleBossCollisions() {
        const boss = this.getEndboss();

        if (!boss || boss.isDead) {
            return;
        }

        this.throwableObjects.forEach((bottle) => {
            if (
                bottle.hitProcessed ||
                !this.isColliding(bottle, boss)
            ) {
                return;
            }

            this.startBottleSplash(bottle);
            boss.hit();
            this.updateBossBar(boss);
            this.checkBossDefeated(boss);
        });
    }

    startBottleSplash(bottle) {
        bottle.hitProcessed = true;
        bottle.splashBottle();
    }

    updateBossBar(boss) {
        const percentage =
            (boss.energy / this.maxBossEnergy) * 100;

        this.bossBar.setPercentage(percentage);
    }

    checkBossDefeated(boss) {
        if (!boss.isDead || this.gameEnded) {
            return;
        }

        this.finishGameWithWin();
    }

    finishGameWithWin() {
        this.gameEnded = true;
        this.stopGameInterval();

        setTimeout(() => {
            this.stopDrawing = true;
            this.stopAllGameObjects();
            showEndScreen(true);
        }, 1500);
    }

    checkJumpOnEnemies() {
        this.enemies.forEach((enemy) => {
            if (
                !this.isNormalEnemy(enemy) ||
                enemy.isDead
            ) {
                return;
            }

            if (this.isJumpingOnEnemy(enemy)) {
                enemy.die();
                this.bounceCharacter();
            }
        });
    }

    isJumpingOnEnemy(enemy) {
        const characterLeft =
            this.character.x + 20;

        const characterRight =
            this.character.x +
            this.character.width -
            20;

        const characterBottom =
            this.character.y +
            this.character.height -
            10;

        const enemyLeft = enemy.x + 8;

        const enemyRight =
            enemy.x +
            enemy.width -
            8;

        const enemyTop = enemy.y + 5;

        const horizontalCollision =
            characterRight > enemyLeft &&
            characterLeft < enemyRight;

        const characterIsFalling =
            this.character.speedY > 0;

        const characterIsAboveEnemy =
            characterBottom >= enemyTop &&
            characterBottom <= enemyTop + 35;

        return (
            horizontalCollision &&
            characterIsFalling &&
            characterIsAboveEnemy
        );
    }

    bounceCharacter() {
        this.character.speedY = -12;
        this.character.isJumping = true;
    }

    checkCharacterEnemyCollisions() {
        const enemy = this.findCollidingNormalEnemy();

        if (!enemy) {
            return;
        }

        if (this.isJumpingOnEnemy(enemy)) {
            return;
        }

        this.damageCharacter(20, enemy);
    }

    findCollidingNormalEnemy() {
        return this.enemies.find((enemy) => {
            return (
                this.isNormalEnemy(enemy) &&
                !enemy.isDead &&
                this.isCharacterCollidingWithEnemy(enemy)
            );
        });
    }

    checkCharacterBossCollision() {
        const boss = this.getEndboss();

        if (
            !boss ||
            boss.isDead ||
            this.gameEnded
        ) {
            return;
        }

        if (this.isCharacterCollidingWithEnemy(boss)) {
            this.damageCharacter(25, boss);
        }
    }

    damageCharacter(amount, enemy) {
        if (!this.canCharacterReceiveDamage()) {
            return;
        }

        this.lastCharacterHit = Date.now();
        this.character.hit(amount);

        this.healthBar.setPercentage(
            this.character.energy
        );

        this.pushCharacterAway(enemy);

        if (this.character.isDead()) {
            this.finishGameWithLoss();
        }
    }

    canCharacterReceiveDamage() {
        const timeSinceLastHit =
            Date.now() - this.lastCharacterHit;

        return (
            timeSinceLastHit >=
            this.characterHitCooldown
        );
    }

    pushCharacterAway(enemy) {
        if (this.character.x < enemy.x) {
            this.character.x -= 40;
        } else {
            this.character.x += 40;
        }

        this.character.x = Math.max(
            0,
            Math.min(
                this.level_end_x,
                this.character.x
            )
        );
    }

    finishGameWithLoss() {
        if (this.gameEnded) {
            return;
        }

        this.gameEnded = true;
        this.stopGameInterval();

        setTimeout(() => {
            this.stopDrawing = true;
            this.stopAllGameObjects();
            showEndScreen(false);
        }, 900);
    }

    getEndboss() {
        return this.enemies.find((enemy) => {
            return enemy instanceof Endboss;
        });
    }

    isNormalEnemy(enemy) {
        return (
            enemy instanceof Chicken ||
            enemy instanceof SmallChicken
        );
    }

    removeDeadEnemies() {
        this.enemies = this.enemies.filter((enemy) => {
            if (enemy instanceof Endboss) {
                return true;
            }

            return !enemy.removalReady;
        });
    }

    removeFinishedBottles() {
        this.throwableObjects =
            this.throwableObjects.filter((bottle) => {
                if (bottle.removeFromWorld) {
                    return false;
                }

                return this.isBottleInsideWorld(bottle);
            });
    }

    isBottleInsideWorld(bottle) {
        return (
            bottle.x < this.level_end_x + 500 &&
            bottle.x > -200 &&
            bottle.y < 600
        );
    }

    updateCoinBar() {
        const percentage =
            (this.coinCount / this.maxCoins) * 100;

        this.coinBar.setPercentage(percentage);
    }

    updateBottleBar() {
        const percentage =
            (this.bottleCount / this.maxBottles) * 100;

        this.bottleBar.setPercentage(percentage);
    }

    isCharacterCollidingWithEnemy(enemy) {
        const characterLeft =
            this.character.x + 25;

        const characterRight =
            this.character.x +
            this.character.width -
            25;

        const characterTop =
            this.character.y + 55;

        const characterBottom =
            this.character.y +
            this.character.height -
            15;

        const enemyLeft = enemy.x + 10;

        const enemyRight =
            enemy.x +
            enemy.width -
            10;

        const enemyTop = enemy.y + 10;

        const enemyBottom =
            enemy.y +
            enemy.height -
            5;

        return (
            characterRight > enemyLeft &&
            characterLeft < enemyRight &&
            characterBottom > enemyTop &&
            characterTop < enemyBottom
        );
    }

    isColliding(firstObject, secondObject) {
        return (
            firstObject.x + firstObject.width >
                secondObject.x &&
            firstObject.x <
                secondObject.x + secondObject.width &&
            firstObject.y + firstObject.height >
                secondObject.y &&
            firstObject.y <
                secondObject.y + secondObject.height
        );
    }

    draw() {
        if (!this.ctx || !this.canvas) {
            return;
        }

        this.clearCanvas();
        this.updateCamera();
        this.drawMovableObjects();
        this.drawFixedObjects();

        if (!this.stopDrawing) {
            requestAnimationFrame(() => {
                this.draw();
            });
        }
    }

    clearCanvas() {
        this.ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );
    }

    updateCamera() {
        this.camera_x = -this.character.x + 100;
    }

    drawMovableObjects() {
        this.ctx.save();
        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.backgroundObjects);
        this.addObjectsToMap(this.clouds);
        this.addObjectsToMap(this.coins);
        this.addObjectsToMap(this.bottles);
        this.addObjectsToMap(this.throwableObjects);
        this.addToMap(this.character);
        this.addObjectsToMap(this.enemies);

        this.ctx.restore();
    }

    drawFixedObjects() {
        this.addToMap(this.healthBar);
        this.addToMap(this.coinBar);
        this.addToMap(this.bottleBar);
        this.drawBossBar();
    }

    drawBossBar() {
        const boss = this.getEndboss();

        if (
            boss &&
            !boss.isDead &&
            this.character.x > 1500
        ) {
            this.addToMap(this.bossBar);
        }
    }

    addObjectsToMap(objects) {
        objects.forEach((object) => {
            this.addToMap(object);
        });
    }

    addToMap(object) {
        if (object && object.img) {
            object.draw(this.ctx);
        }
    }
}