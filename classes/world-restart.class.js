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
            this.endGameTimeout = null;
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
            this.endGameTimeout = null;
            this.completeGameEnd(false);
        }, 1000);
    },

    /**
     * Bereitet das Spielende vor.
     *
     * Die Spiellogik wird sofort gestoppt.
     * Das Zeichnen läuft kurz weiter, damit die
     * Todes- oder Bossanimation sichtbar bleibt.
     *
     * @returns {void}
     */
    prepareGameEnd() {
        this.clearEndGameTimeout();
        this.gameEnded = true;
        this.canThrow = false;

        this.stopGameInterval();
        this.resetKeyboardState();
    },

    /**
     * Beendet die Spielwelt und zeigt den Endscreen.
     *
     * @param {boolean} won Gibt an, ob das Spiel gewonnen wurde.
     * @returns {void}
     */
    completeGameEnd(won) {
        if (this.stopDrawing) {
            return;
        }

        this.stopDrawing = true;
        this.stopAnimationFrame();
        this.stopAllGameObjects();

        if (typeof showEndScreen === 'function') {
            showEndScreen(won);
        }
    },

    /**
     * Setzt alle Tastatur- und Touchzustände zurück.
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
     * Stoppt die bestehende Spielwelt vollständig.
     *
     * Diese Methode wird vor einem Neustart verwendet,
     * damit keine alten Intervalle weiterlaufen.
     *
     * @returns {void}
     */
    stop() {
        this.gameEnded = true;
        this.stopDrawing = true;
        this.canThrow = false;

        this.clearEndGameTimeout();
        this.stopGameInterval();
        this.stopAnimationFrame();
        this.stopAllGameObjects();
        this.resetKeyboardState();
    },

    /**
     * Löscht einen noch laufenden Endscreen-Timeout.
     *
     * @returns {void}
     */
    clearEndGameTimeout() {
        if (this.endGameTimeout === null) {
            return;
        }

        clearTimeout(this.endGameTimeout);
        this.endGameTimeout = null;
    },

    /**
     * Stoppt alle aktiven Objekte der Spielwelt.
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
     * @param {Object[]} objects Liste der Spielobjekte.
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
     * @param {Object} object Spielobjekt.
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