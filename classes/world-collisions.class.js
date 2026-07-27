Object.assign(World.prototype, {
    /**
     * Checks all game collisions.
     *
     * @returns {void}
     */
    checkCollisions() {
        if (
            !this.gameStarted ||
            this.gameEnded ||
            this.isPaused
        ) {
            return;
        }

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
        if (!object) {
            return true;
        }

        if (object.dead === true) {
            return true;
        }

        if (typeof object.isDead === "function") {
            return object.isDead();
        }

        return object.isDead === true;
    },

    /**
     * Checks whether the game has ended.
     *
     * @returns {void}
     */
    checkGameEnd() {
        if (this.endScheduled) {
            return;
        }

        if (this.character.isDead()) {
            this.scheduleEnd("lose");
            return;
        }

        const boss = this.getEndboss();

        if (boss && this.isObjectDead(boss)) {
            this.scheduleEnd("win");
        }
    },

    /**
     * Schedules the end of the game.
     *
     * @param {"win"|"lose"} type End type.
     * @returns {void}
     */
    scheduleEnd(type) {
        this.endScheduled = true;

        if (type === "lose") {
            gameSounds.playCharacterDeath();
        }

        if (type === "win") {
            gameSounds.playEndbossDeath();
        }

        const loseDelay =
            this.character.IMAGES_DEAD.length * 100 + 150;

        const delay =
            type === "lose"
                ? loseDelay
                : 2500;

        this.endTimeout = setTimeout(() => {
            this.showEndScreen(type);
        }, delay);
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
        const endScreenContainer =
            document.getElementById("endScreen");

        const menuButton =
            document.getElementById("end-button");

        const playAgainButton =
            document.getElementById(
                "play-again-button"
            );

        if (endScreenContainer) {
            endScreenContainer.classList.remove(
                "d-none"
            );
        }

        if (menuButton) {
            menuButton.style.display = "flex";
        }

        if (playAgainButton) {
            playAgainButton.style.display = "flex";
        }
    },

    /**
     * Checks collisions between the character and enemies.
     *
     * @returns {void}
     */
    checkEnemyCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (
                !this.canEnemyDamageCharacter(
                    enemy
                )
            ) {
                return;
            }

            this.character.hit();

            this.statusBar.setPercentage(
                this.character.energy
            );
        });
    },

    /**
     * Checks whether an enemy can damage the character.
     *
     * @param {MovableObject} enemy Enemy object.
     * @returns {boolean}
     */
    canEnemyDamageCharacter(enemy) {
        return Boolean(
            !this.isObjectDead(enemy) &&
            this.character.isColliding(enemy) &&
            !this.character.isHurt()
        );
    },

    /**
     * Checks collisions with coins and bottles.
     *
     * @returns {void}
     */
    checkCollectableCollisions() {
        if (!this.collectableObjects) {
            return;
        }

        this.collectableObjects =
            this.collectableObjects.filter(
                (object) => {
                    const isCollected =
                        this.character.isColliding(
                            object
                        );

                    if (!isCollected) {
                        return true;
                    }

                    if (object.isCoin) {
                        this.collectCoin();
                    } else {
                        this.collectBottle();
                    }

                    return false;
                }
            );
    },

    /**
     * Collects one coin.
     *
     * @returns {void}
     */
    collectCoin() {
        this.statusBarCoins.coins =
            (this.statusBarCoins.coins || 0) + 1;

        gameSounds.playCoinCollect();

        this.statusBarCoins.collectCoin(
            this.getCoinPercentage()
        );
    },

    /**
     * Collects one bottle.
     *
     * @returns {void}
     */
    collectBottle() {
        this.statusBarBottles.bottles =
            (this.statusBarBottles.bottles || 0) + 1;

        gameSounds.playBottleCollect();

        this.statusBarBottles.collectBottle(
            this.getBottlePercentage()
        );
    },

    /**
     * Returns the collected bottle percentage.
     *
     * @returns {number}
     */
    getBottlePercentage() {
        const maximumBottles =
            this.totalBottles || 1;

        const collectedBottles =
            this.statusBarBottles.bottles || 0;

        if (collectedBottles <= 0) {
            return 0;
        }

        const percentage =
            collectedBottles *
            (100 / maximumBottles);

        return Math.min(
            100,
            Math.max(20, percentage)
        );
    },

    /**
     * Returns the collected coin percentage.
     *
     * @returns {number}
     */
    getCoinPercentage() {
        const maximumCoins =
            this.totalCoins || 1;

        const collectedCoins =
            this.statusBarCoins.coins || 0;

        if (collectedCoins <= 0) {
            return 0;
        }

        const percentage =
            collectedCoins *
            (100 / maximumCoins);

        return Math.min(
            100,
            Math.max(20, percentage)
        );
    },

    /**
     * Checks collisions between thrown bottles and enemies.
     *
     * @returns {void}
     */
    checkBottleCollisions() {
        if (!this.throwableObjects) {
            return;
        }

        const boss = this.getEndboss();

        this.throwableObjects.forEach(
            (bottle) => {
                if (bottle.hasSplashed) {
                    return;
                }

                this.checkBottleChickenHits(
                    bottle
                );

                this.checkBottleBossHit(
                    bottle,
                    boss
                );
            }
        );
    },

    /**
     * Checks whether a bottle hits a chicken.
     *
     * @param {ThrowableObject} bottle Thrown bottle.
     * @returns {void}
     */
    checkBottleChickenHits(bottle) {
        for (const enemy of this.level.enemies) {
            if (bottle.hasSplashed) {
                return;
            }

            if (
                !this.isChickenEnemy(enemy) ||
                this.isObjectDead(enemy) ||
                !bottle.isColliding(enemy)
            ) {
                continue;
            }

            gameSounds.playEnemyHit();

            if (typeof enemy.die === "function") {
                enemy.die();
            }

            this.splashBottleAtImpact(
                bottle
            );

            return;
        }
    },

    /**
     * Checks whether an object is a chicken enemy.
     *
     * @param {MovableObject} enemy Enemy object.
     * @returns {boolean}
     */
    isChickenEnemy(enemy) {
        const isNormalChicken =
            enemy instanceof Chicken;

        const isSmallChicken =
            typeof SmallChicken !== "undefined" &&
            enemy instanceof SmallChicken;

        return (
            isNormalChicken ||
            isSmallChicken
        );
    },

    /**
     * Checks whether a bottle hits the endboss.
     *
     * @param {ThrowableObject} bottle Thrown bottle.
     * @param {Endboss|undefined} boss Endboss object.
     * @returns {void}
     */
    checkBottleBossHit(bottle, boss) {
        if (
            bottle.hasSplashed ||
            !boss ||
            this.isObjectDead(boss) ||
            !bottle.isColliding(boss)
        ) {
            return;
        }

        gameSounds.playEndbossHit();

        if (typeof boss.takeHit === "function") {
            boss.takeHit();
        }

        this.statusBarEndboss.healthEndboss(
            boss.energy
        );

        this.splashBottleAtImpact(
            bottle
        );
    },

    /**
     * Starts the bottle splash at its current position.
     *
     * @param {ThrowableObject} bottle Thrown bottle.
     * @returns {void}
     */
    splashBottleAtImpact(bottle) {
        if (
            bottle.hasSplashed ||
            typeof bottle.onImpact !== "function"
        ) {
            return;
        }

        bottle.impactX = bottle.x;
        bottle.impactY = bottle.y;
        bottle.onImpact();
    },

    /**
     * Returns the endboss from the level.
     *
     * @returns {Endboss|undefined}
     */
    getEndboss() {
        return this.level.enemies.find(
            (enemy) =>
                enemy instanceof Endboss
        );
    },

    /**
     * Checks whether the character jumps onto an enemy.
     *
     * @returns {void}
     */
    checkJumpOnEnemies() {
        const currentBottom =
            this.getCharacterBottomForStomp();

        const previousBottom =
            this.lastCharacterBottom ??
            currentBottom;

        this.level.enemies.forEach(
            (enemy) => {
                this.tryStompEnemy(
                    enemy,
                    previousBottom,
                    currentBottom
                );
            }
        );

        this.lastCharacterBottom =
            currentBottom;
    },

    /**
     * Tries to defeat an enemy by jumping onto it.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @returns {void}
     */
    tryStompEnemy(
        enemy,
        previousBottom,
        currentBottom
    ) {
        if (
            !this.canStompEnemy(
                enemy,
                previousBottom,
                currentBottom
            )
        ) {
            return;
        }

        gameSounds.playEnemyHit();

        if (typeof enemy.die === "function") {
            enemy.die();
        }

        this.character.speedY = -12;
    },

    /**
     * Checks whether the character can stomp an enemy.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @returns {boolean}
     */
    canStompEnemy(
        enemy,
        previousBottom,
        currentBottom
    ) {
        const characterIsFalling =
            this.character.speedY > 0;

        return Boolean(
            this.isChickenEnemy(enemy) &&
            !this.isObjectDead(enemy) &&
            characterIsFalling &&
            this.hasStompCollision(
                enemy,
                previousBottom,
                currentBottom,
                10
            )
        );
    },

    /**
     * Checks the complete stomp collision.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @param {number} earlyPixels Additional detection area.
     * @returns {boolean}
     */
    hasStompCollision(
        enemy,
        previousBottom,
        currentBottom,
        earlyPixels = 0
    ) {
        return Boolean(
            this.hasHorizontalStompOverlap(
                enemy
            ) &&
            this.hasVerticalStompOverlap(
                enemy,
                previousBottom,
                currentBottom,
                earlyPixels
            )
        );
    },

    /**
     * Checks the horizontal stomp overlap.
     *
     * @param {MovableObject} enemy Enemy object.
     * @returns {boolean}
     */
    hasHorizontalStompOverlap(enemy) {
        const characterOffset =
            this.character.offset || {};

        const enemyOffset =
            enemy.offset || {};

        const characterLeft =
            this.character.x +
            (characterOffset.left || 0);

        const characterRight =
            this.character.x +
            this.character.width -
            (characterOffset.right || 0);

        const enemyLeft =
            enemy.x +
            (enemyOffset.left || 0);

        const enemyRight =
            enemy.x +
            enemy.width -
            (enemyOffset.right || 0);

        return Boolean(
            characterRight > enemyLeft &&
            characterLeft < enemyRight
        );
    },

    /**
     * Checks the vertical stomp overlap.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @param {number} earlyPixels Additional detection area.
     * @returns {boolean}
     */
    hasVerticalStompOverlap(
        enemy,
        previousBottom,
        currentBottom,
        earlyPixels = 0
    ) {
        const enemyOffset =
            enemy.offset || {};

        const enemyTop =
            enemy.y +
            (enemyOffset.top || 0);

        const stompTop =
            enemyTop - earlyPixels;

        const stompBottom =
            enemyTop + 30;

        const crossedEnemyTop =
            previousBottom <= stompTop &&
            currentBottom >= stompTop;

        const characterInsideStompZone =
            currentBottom >= stompTop &&
            currentBottom <= stompBottom;

        return Boolean(
            crossedEnemyTop ||
            characterInsideStompZone
        );
    },

    /**
     * Returns the bottom of the character collision box.
     *
     * @returns {number}
     */
    getCharacterBottomForStomp() {
        const bottomOffset =
            this.character.offset?.bottom || 0;

        return (
            this.character.y +
            this.character.height -
            bottomOffset
        );
    }
});