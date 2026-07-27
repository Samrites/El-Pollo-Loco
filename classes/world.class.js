class World {
    character = new Character();
    level = createLevel1();

    canvas;
    ctx;
    keyboard;

    camera_x = 0;

    statusBar = new StatusBar();
    statusBarCoins = new StatusBar();
    statusBarBottles = new StatusBar();
    statusBarEndboss = new StatusBar();

    throwableObjects = [];
    collectableObjects = [];

    totalCoins = 0;
    totalBottles = 0;

    lastThrowTime = 0;
    lastCharacterBottom = null;

    startScreen = new StartScreen();
    endScreen = new EndScreen();

    gameStarted = false;
    gameEnded = false;
    endScheduled = false;
    isPaused = false;
    stopDrawing = false;

    gameInterval = null;
    animationFrameId = null;
    endTimeout = null;

    /**
     * Creates the game world.
     *
     * @param {HTMLCanvasElement} canvas Game canvas.
     * @param {Keyboard} keyboard Keyboard state.
     */
    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.keyboard = keyboard;

        this.setupStatusBars();
        this.setupCollectables();
        this.setWorld();
        this.draw();
        this.run();

        gameSounds.playStartScreenLoop();
    }

    /**
     * Starts the game.
     *
     * @returns {void}
     */
    startGame() {
        this.gameStarted = true;
        this.gameEnded = false;
        this.isPaused = false;

        gameSounds.playGameplayBackgroundLoop();
    }

    /**
     * Updates the pause state.
     *
     * @param {boolean} paused New pause state.
     * @returns {void}
     */
    setPaused(paused) {
        if (
            this.gameEnded ||
            this.isPaused === paused
        ) {
            return;
        }

        this.isPaused = paused;

        if (paused) {
            this.releaseInputs();
        }

        this.syncBackgroundAudio();
    }

    /**
     * Releases all active keyboard inputs.
     *
     * @returns {void}
     */
    releaseInputs() {
        if (!this.keyboard) {
            return;
        }

        Object.keys(this.keyboard).forEach((key) => {
            this.keyboard[key] = false;
        });
    }

    /**
     * Synchronizes the background music with the game state.
     *
     * @returns {void}
     */
    syncBackgroundAudio() {
        if (this.isPaused) {
            this.pauseBackgroundAudio();
            return;
        }

        if (
            gameSounds.isMuted() ||
            this.gameEnded
        ) {
            return;
        }

        if (this.gameStarted) {
            gameSounds.playGameplayBackgroundLoop();
        } else {
            gameSounds.playStartScreenLoop();
        }
    }

    /**
     * Pauses the background music.
     *
     * @returns {void}
     */
    pauseBackgroundAudio() {
        gameSounds.startScreenMusic.pause();
    }

    /**
     * Sets the positions and values of all status bars.
     *
     * @returns {void}
     */
    setupStatusBars() {
        this.placeStatusBars();
        this.initializeStatusBarValues();
    }

    /**
     * Places all status bars on the canvas.
     *
     * @returns {void}
     */
    placeStatusBars() {
        this.statusBar.x = 30;
        this.statusBar.y = 5;

        this.statusBarCoins.x = 30;
        this.statusBarCoins.y = 50;

        this.statusBarBottles.x = 30;
        this.statusBarBottles.y = 95;

        this.statusBarEndboss.x =
            this.canvas.width - 230;

        this.statusBarEndboss.y = 5;
    }

    /**
     * Sets the initial status bar values.
     *
     * @returns {void}
     */
    initializeStatusBarValues() {
        this.statusBar.setPercentage(
            this.character.energy
        );

        this.statusBarCoins.coins = 0;
        this.statusBarCoins.collectCoin(0);

        this.statusBarBottles.bottles = 0;
        this.statusBarBottles.collectBottle(0);

        this.statusBarEndboss.healthEndboss(100);
    }

    /**
     * Creates all collectable objects.
     *
     * @returns {void}
     */
    setupCollectables() {
        this.collectableObjects = [];

        this.createCoins();
        this.createBottles();
    }

    /**
     * Creates all coins.
     *
     * @returns {void}
     */
    createCoins() {
        const coinPositions = [
            [450, 290],
            [700, 220],
            [950, 300],
            [1200, 180],
            [1450, 280],
            [1700, 210],
            [1950, 300],
            [2200, 190],
            [2450, 280],
            [2700, 220],
            [2950, 300],
            [3200, 180],
            [3450, 280],
            [3700, 210],
            [3950, 300],
            [4200, 190],
            [4450, 280],
            [4700, 220]
        ];

        this.totalCoins = coinPositions.length;

        coinPositions.forEach(([x, y]) => {
            const coin =
                new CollectableObjects(x, y);

            coin.isCoin = true;
            coin.width = 60;
            coin.height = 60;

            coin.offset = {
                top: 14,
                right: 14,
                bottom: 14,
                left: 14
            };

            this.collectableObjects.push(coin);
        });
    }

    /**
     * Creates all collectable bottles.
     *
     * @returns {void}
     */
    createBottles() {
        const bottlePositions = [
            [600, 350],
            [900, 350],
            [1200, 350],
            [1500, 350],
            [1800, 350],
            [2100, 350],
            [2400, 350],
            [2700, 350],
            [3000, 350],
            [3300, 350],
            [3600, 350],
            [3900, 350],
            [4200, 350],
            [4500, 350],
            [4800, 350]
        ];

        this.totalBottles =
            bottlePositions.length;

        bottlePositions.forEach(
            ([x, y], index) => {
                const bottle =
                    new CollectableObjects(x, y);

                const imagePath =
                    bottle.IMAGES_BOTTLES[
                        index %
                        bottle.IMAGES_BOTTLES.length
                    ];

                bottle.isCoin = false;
                bottle.loadImage(imagePath);

                bottle.width = 50;
                bottle.height = 70;

                bottle.offset = {
                    top: 8,
                    right: 10,
                    bottom: 5,
                    left: 10
                };

                this.collectableObjects.push(
                    bottle
                );
            }
        );
    }

    /**
     * Assigns the world reference to all active objects.
     *
     * @returns {void}
     */
    setWorld() {
        this.character.world = this;

        this.level.enemies.forEach((enemy) => {
            enemy.world = this;
        });

        this.level.clouds.forEach((cloud) => {
            cloud.world = this;
        });

        this.collectableObjects.forEach(
            (object) => {
                object.world = this;
            }
        );
    }

    /**
     * Starts the main game interval.
     *
     * @returns {void}
     */
    run() {
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
        }

        this.gameInterval = setInterval(() => {
            this.checkCollisions();
            this.checkThrowObjects();
        }, 1000 / 60);
    }

    /**
     * Checks whether a bottle should be thrown.
     *
     * @returns {void}
     */
    checkThrowObjects() {
        if (!this.canThrowBottle()) {
            return;
        }

        this.consumeBottle();

        const bottle =
            this.createThrowableBottle();

        this.throwableObjects.push(bottle);
    }

    /**
     * Checks whether the character can throw a bottle.
     *
     * @returns {boolean}
     */
    canThrowBottle() {
        if (
            !this.gameStarted ||
            this.gameEnded ||
            this.isPaused ||
            this.character.isDead()
        ) {
            return false;
        }

        if (!this.keyboard.D) {
            return false;
        }

        if (this.isThrowOnCooldown()) {
            return false;
        }

        return (
            this.statusBarBottles.bottles > 0
        );
    }

    /**
     * Removes one bottle from the inventory.
     *
     * @returns {void}
     */
    consumeBottle() {
        this.lastThrowTime = Date.now();

        this.statusBarBottles.bottles =
            Math.max(
                0,
                this.statusBarBottles.bottles - 1
            );

        this.statusBarBottles.collectBottle(
            this.getBottlePercentage()
        );
    }

    /**
     * Creates a throwable bottle next to the character.
     *
     * @returns {ThrowableObject}
     */
    createThrowableBottle() {
        const direction =
            this.character.otherDirection
                ? -1
                : 1;

        const spawnX =
            direction === -1
                ? this.character.x + 15
                : this.character.x +
                  this.character.width -
                  65;

        const spawnY =
            this.character.y + 95;

        const bottle =
            new ThrowableObject(
                spawnX,
                spawnY,
                360,
                direction
            );

        bottle.world = this;

        return bottle;
    }

    /**
     * Checks whether throwing is currently on cooldown.
     *
     * @returns {boolean}
     */
    isThrowOnCooldown() {
        return (
            Date.now() -
            this.lastThrowTime <
            500
        );
    }
}