Object.assign(World.prototype, {
    /**
     * Beendet das Spiel mit einem Sieg.
     *
     * @returns {void}
     */
    finishGameWithWin() {
        if (this.gameEnded) {
            return;
        }

        this.prepareGameEnd();

        this.endGameTimeout = setTimeout(() => {
            this.completeGameEnd(true);
        }, 1400);
    },

    /**
     * Beendet das Spiel mit einer Niederlage.
     *
     * @returns {void}
     */
    finishGameWithLoss() {
        if (this.gameEnded) {
            return;
        }

        this.prepareGameEnd();

        this.endGameTimeout = setTimeout(() => {
            this.completeGameEnd(false);
        }, 1000);
    },

    /**
     * Bereitet das Spielende vor.
     *
     * @returns {void}
     */
    prepareGameEnd() {
        this.gameEnded = true;
        this.stopGameInterval();
        this.resetKeyboardState();
    },

    /**
     * Zeigt den Endscreen an.
     *
     * @param {boolean} won
     * @returns {void}
     */
    completeGameEnd(won) {
        this.stopDrawing = true;
        this.stopAllGameObjects();
        showEndScreen(won);
    },

    /**
     * Setzt alle Tastenzustände zurück.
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
     * Stoppt die gesamte Spielwelt.
     *
     * @returns {void}
     */
    stop() {
        this.gameEnded = true;
        this.stopDrawing = true;

        this.clearEndGameTimeout();
        this.stopGameInterval();
        this.stopAnimationFrame();
        this.stopAllGameObjects();
        this.resetKeyboardState();
    },

    /**
     * Löscht den Timeout für den Endscreen.
     *
     * @returns {void}
     */
    clearEndGameTimeout() {
        if (!this.endGameTimeout) {
            return;
        }

        clearTimeout(this.endGameTimeout);
        this.endGameTimeout = null;
    },

    /**
     * Stoppt die Spielschleife.
     *
     * @returns {void}
     */
    stopGameInterval() {
        if (!this.gameInterval) {
            return;
        }

        clearInterval(this.gameInterval);
        this.gameInterval = null;
    },

    /**
     * Stoppt die Zeichenanimation.
     *
     * @returns {void}
     */
    stopAnimationFrame() {
        if (!this.animationFrameId) {
            return;
        }

        cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
    },

    /**
     * Stoppt alle aktiven Spielobjekte.
     *
     * @returns {void}
     */
    stopAllGameObjects() {
        this.stopObject(this.character);
        this.stopObjects(this.enemies);
        this.stopObjects(this.clouds);
        this.stopObjects(this.coins);
        this.stopObjects(this.bottles);
        this.stopObjects(this.throwableObjects);
    },

    /**
     * Stoppt alle Objekte eines Arrays.
     *
     * @param {Array} objects
     * @returns {void}
     */
    stopObjects(objects) {
        if (!Array.isArray(objects)) {
            return;
        }

        objects.forEach((object) => {
            this.stopObject(object);
        });
    },

    /**
     * Stoppt ein einzelnes Objekt sicher.
     *
     * @param {Object} object
     * @returns {void}
     */
    stopObject(object) {
        if (
            object &&
            typeof object.stop === 'function'
        ) {
            object.stop();
        }
    }
});