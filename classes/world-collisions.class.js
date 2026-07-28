Object.assign(World.prototype, {
    /**
     * Checks all game collisions.
     *
     * @returns {void}
     */
    checkCollisions() {
        if (!this.gameStarted || this.gameEnded || this.isPaused) {return;}
        this.checkGameEnd();
        this.checkJumpOnEnemies();
        this.checkEnemyCollisions();
        this.checkCollectableCollisions();
        this.checkBottleCollisions();
    },

    /**
     * Checks whether an object is dead.
     *
     * Some classes use a boolean property named "dead",
     * while other classes provide an isDead() method.
     *
     * @param {MovableObject} object Object to check.
     * @returns {boolean}
     */
    isObjectDead(object) {
        if (!object) {return true;}
        if (object.dead === true) {return true;}
        if (typeof object.isDead === "function") {return object.isDead();}
        return object.isDead === true;
    },

    /**
     * Checks whether the game has ended.
     *
     * @returns {void}
     */
    checkGameEnd() {
        if (this.endScheduled) {return;}
        if (this.character.isDead()) {this.scheduleEnd("lose");return;}
        const boss = this.getEndboss();
        if (boss && this.isObjectDead(boss)) {this.scheduleEnd("win");}
    },

    /**
     * Schedules the end of the game.
     *
     * @param {"win"|"lose"} type End type.
     * @returns {void}
     */
    scheduleEnd(type) {
        this.endScheduled = true;
        if (type === "lose") {gameSounds.playCharacterDeath();}
        if (type === "win") {gameSounds.playEndbossDeath();}
        const loseDelay = this.character.IMAGES_DEAD.length * 100 + 150;
        const delay = type === "lose" ?loseDelay:2500;
        this.endTimeout = setTimeout(() => {this.showEndScreen(type);},delay);
    },

    /**
     * Displays the final game screen.
     *
     * @param {"win"|"lose"} type End type.
     * @returns {void}
     */
    showEndScreen(type) {
        this.gameEnded = true;
        this.releaseInputs();
        gameSounds.stopAllSounds();

        this.renderEndScreenByType(type);
        this.showEndButtons();
    },

    /**
     * Selects the matching end screen.
     *
     * @param {"win"|"lose"} type End type.
     * @returns {void}
     */
    renderEndScreenByType(type) {
        if (type === "win") {
            this.endScreen.showWin();
            gameSounds.playWinEndScreenSound();
            return;
        }

        this.endScreen.showLose();
        gameSounds.playLoseEndScreenSound();
    },

    /**
     * Displays the end screen and its buttons.
     *
     * @returns {void}
     */
    showEndButtons() {
        const endScreenContainer = document.getElementById("endScreen");
        const menuButton = document.getElementById("end-button");
        const playAgainButton = document.getElementById( "play-again-button");
        if (endScreenContainer) {endScreenContainer.classList.remove( "d-none");}
        if (menuButton) {menuButton.style.display = "flex";}
        if (playAgainButton) {playAgainButton.style.display = "flex";}
    },
});
