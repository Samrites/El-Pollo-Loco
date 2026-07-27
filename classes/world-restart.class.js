Object.assign(World.prototype, {
    /**
     * Restarts the game and resets all active objects.
     *
     * @param {boolean} startImmediately Whether the game starts immediately.
     * @returns {void}
     */
    restartGame(startImmediately = false) {
        gameSounds.stopAllSounds();
        this.disposeActiveObjects();
        this.resetRuntimeState();
        this.resetUiState(startImmediately);

        if (startImmediately) {
            this.startGame();
        } else {
            gameSounds.playStartScreenLoop();
        }
    },

    /**
     * Stops all active objects and their timers.
     *
     * @returns {void}
     */
    disposeActiveObjects() {
        this.collectDisposableObjects().forEach((object) => {
            this.safeDispose(object);
        });
    },

    /**
     * Returns all objects that may contain active timers.
     *
     * @returns {Array}
     */
    collectDisposableObjects() {
        return [
            this.character,
            ...(this.level?.enemies || []),
            ...(this.level?.clouds || []),
            ...(this.throwableObjects || []),
            ...(this.collectableObjects || [])
        ];
    },

    /**
     * Stops one object when possible.
     *
     * @param {Object} object Game object.
     * @returns {void}
     */
    safeDispose(object) {
        if (!object) {
            return;
        }

        if (typeof object.dispose === "function") {
            object.dispose();
            return;
        }

        if (typeof object.stop === "function") {
            object.stop();
        }
    },

    /**
     * Resets all runtime values.
     *
     * @returns {void}
     */
    resetRuntimeState() {
        this.resetGameplayFlags();
        this.resetWorldObjects();
        this.resetKeyboardState();

        if (typeof this.setupStatusBars === "function") {
            this.setupStatusBars();
        }

        if (typeof this.setupCollectables === "function") {
            this.setupCollectables();
        }

        if (typeof this.setWorld === "function") {
            this.setWorld();
        }
    },

    /**
     * Resets all gameplay flags.
     *
     * @returns {void}
     */
    resetGameplayFlags() {
        this.gameStarted = false;
        this.gameEnded = false;
        this.endScheduled = false;
        this.isPaused = false;
        this.stopDrawing = false;
        this.camera_x = 0;
        this.lastThrowTime = 0;
        this.lastCharacterBottom = null;

        if (this.endTimeout) {
            clearTimeout(this.endTimeout);
            this.endTimeout = null;
        }
    },

    /**
     * Creates fresh game objects.
     *
     * @returns {void}
     */
    resetWorldObjects() {
        this.throwableObjects = [];
        this.collectableObjects = [];

        this.character = new Character();
        this.level = createLevel1();

        this.statusBar = new StatusBar();
        this.statusBarCoins = new StatusBar();
        this.statusBarBottles = new StatusBar();
        this.statusBarEndboss = new StatusBar();

        if (!this.startScreen) {
            this.startScreen = new StartScreen();
        }

        this.endScreen = new EndScreen();
    },

    /**
     * Resets every keyboard value.
     *
     * @returns {void}
     */
    resetKeyboardState() {
        if (!this.keyboard) {
            return;
        }

        Object.keys(this.keyboard).forEach((key) => {
            this.keyboard[key] = false;
        });
    },

    /**
     * Resets the visible interface.
     *
     * @param {boolean} startImmediately Whether the game starts immediately.
     * @returns {void}
     */
    resetUiState(startImmediately = false) {
        const startScreen =
            document.getElementById("startScreen");

        const endScreen =
            document.getElementById("endScreen");

        if (endScreen) {
            endScreen.classList.add("d-none");
        }

        if (startImmediately) {
            if (startScreen) {
                startScreen.classList.add("d-none");
            }

            return;
        }

        if (startScreen) {
            startScreen.classList.remove("d-none");
        }
    }
});