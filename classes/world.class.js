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
        this.character.resetIdleTimer();

        gameSounds.playGameplayBackgroundLoop();
    }

    /**
     * Updates the pause state.
     *
     * @param {boolean} paused New pause state.
     * @returns {void}
     */
    setPaused(paused) {
        if (this.gameEnded || this.isPaused === paused) {return;}
        this.isPaused = paused;
        if (paused) {this.releaseInputs();}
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
        if (this.isPaused) {this.pauseBackgroundAudio();return;}
        if (gameSounds.isMuted() || this.gameEnded) {return;}
        if (this.gameStarted) {gameSounds.playGameplayBackgroundLoop();} else {gameSounds.playStartScreenLoop();}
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
        this.statusBarEndboss.x = this.canvas.width - 230;
        this.statusBarEndboss.y = 55;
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

}
