Object.assign(World.prototype, {
    /**
     * Prüft das Einsammeln von Münzen.
     *
     * @returns {void}
     */
    checkCoinCollisions() {
        this.coins = this.coins.filter((coin) => {
            if (!this.character.isColliding(coin)) {
                return true;
            }

            this.coinCount++;
            this.updateCoinBar();
            return false;
        });
    },

    /**
     * Prüft das Einsammeln von Flaschen.
     *
     * @returns {void}
     */
    checkBottleCollisions() {
        this.bottles = this.bottles.filter((bottle) => {
            if (!this.character.isColliding(bottle)) {
                return true;
            }

            this.bottleCount++;
            this.updateBottleBar();
            return false;
        });
    },

    /**
     * Prüft, ob eine Flasche geworfen werden soll.
     *
     * @returns {void}
     */
    checkThrowObjects() {
        if (!this.keyboard.D) {
            this.canThrow = true;
            return;
        }

        if (!this.canCreateThrowableBottle()) {
            return;
        }

        this.throwBottle();
        this.canThrow = false;
    },

    /**
     * Prüft, ob Pepe eine Flasche werfen darf.
     *
     * @returns {boolean}
     */
    canCreateThrowableBottle() {
        return (
            this.canThrow &&
            this.bottleCount > 0 &&
            !this.gameEnded &&
            !this.character.isDead()
        );
    },

    /**
     * Erstellt eine geworfene Flasche.
     *
     * @returns {void}
     */
    throwBottle() {
        const directionLeft =
            this.character.otherDirection;

        const bottleX =
            this.getThrowableBottleX(
                directionLeft
            );

        const bottleY =
            this.character.y + 95;

        const bottle = new ThrowableObject(
            bottleX,
            bottleY,
            directionLeft
        );

        this.addThrowableBottle(bottle);
        this.useCollectedBottle();
        this.character.resetIdleTimer();
    },

    /**
     * Berechnet die horizontale Startposition der Flasche.
     *
     * @param {boolean} directionLeft
     * @returns {number}
     */
    getThrowableBottleX(directionLeft) {
        if (directionLeft) {
            return this.character.x + 15;
        }

        return (
            this.character.x +
            this.character.width -
            65
        );
    },

    /**
     * Fügt eine Wurfflasche zur Spielwelt hinzu.
     *
     * @param {ThrowableObject} bottle
     * @returns {void}
     */
    addThrowableBottle(bottle) {
        bottle.world = this;
        this.throwableObjects.push(bottle);
    },

    /**
     * Verbraucht eine eingesammelte Flasche.
     *
     * @returns {void}
     */
    useCollectedBottle() {
        this.bottleCount--;
        this.updateBottleBar();
    },

    /**
     * Prüft Flaschentreffer gegen normale Gegner.
     *
     * @returns {void}
     */
    checkBottleEnemyCollisions() {
        this.throwableObjects.forEach((bottle) => {
            if (!this.canBottleHit(bottle)) {
                return;
            }

            const enemy =
                this.findHitNormalEnemy(bottle);

            if (enemy) {
                this.processBottleEnemyHit(
                    bottle,
                    enemy
                );
            }
        });
    },

    /**
     * Prüft, ob eine Flasche noch treffen darf.
     *
     * @param {ThrowableObject} bottle
     * @returns {boolean}
     */
    canBottleHit(bottle) {
        return (
            bottle &&
            !bottle.splash &&
            !bottle.hitProcessed &&
            !bottle.removeFromWorld
        );
    },

    /**
     * Sucht einen getroffenen normalen Gegner.
     *
     * @param {ThrowableObject} bottle
     * @returns {Chicken|SmallChicken|undefined}
     */
    findHitNormalEnemy(bottle) {
        return this.enemies.find((enemy) => {
            return (
                this.isLivingNormalEnemy(enemy) &&
                bottle.isColliding(enemy)
            );
        });
    },

    /**
     * Prüft, ob ein normaler Gegner noch lebt.
     *
     * @param {MovableObject} enemy
     * @returns {boolean}
     */
    isLivingNormalEnemy(enemy) {
        return (
            this.isNormalEnemy(enemy) &&
            !enemy.isDead
        );
    },

    /**
     * Verarbeitet einen Flaschentreffer gegen ein Huhn.
     *
     * @param {ThrowableObject} bottle
     * @param {Chicken|SmallChicken} enemy
     * @returns {void}
     */
    processBottleEnemyHit(bottle, enemy) {
        this.finishBottleHit(bottle);
        enemy.die();
    },

    /**
     * Prüft Flaschentreffer gegen den Endboss.
     *
     * @returns {void}
     */
    checkBottleBossCollisions() {
        const boss = this.getEndboss();

        if (!boss || boss.isDead) {
            return;
        }

        this.throwableObjects.forEach((bottle) => {
            this.checkSingleBottleBossHit(
                bottle,
                boss
            );
        });
    },

    /**
     * Prüft eine einzelne Flasche gegen den Endboss.
     *
     * @param {ThrowableObject} bottle
     * @param {Endboss} boss
     * @returns {void}
     */
    checkSingleBottleBossHit(bottle, boss) {
        if (!this.canBottleHit(bottle)) {
            return;
        }

        if (!bottle.isColliding(boss)) {
            return;
        }

        this.processBottleBossHit(
            bottle,
            boss
        );
    },

    /**
     * Verarbeitet einen Flaschentreffer gegen den Endboss.
     *
     * @param {ThrowableObject} bottle
     * @param {Endboss} boss
     * @returns {void}
     */
    processBottleBossHit(bottle, boss) {
        if (!this.canBossReceiveBottleHit(boss)) {
            return;
        }

        boss.hit();
        this.finishBottleHit(bottle);
        this.updateBossBar();

        if (boss.isDead) {
            this.finishGameWithWin();
        }
    },

    /**
     * Prüft, ob der Endboss Schaden erhalten darf.
     *
     * @param {Endboss} boss
     * @returns {boolean}
     */
    canBossReceiveBottleHit(boss) {
        return (
            !boss.isDead &&
            !boss.isHurt
        );
    },

    /**
     * Beendet einen Flaschentreffer.
     *
     * @param {ThrowableObject} bottle
     * @returns {void}
     */
    finishBottleHit(bottle) {
        bottle.hitProcessed = true;
        bottle.splashBottle();
    },

    /**
     * Prüft, ob Pepe von oben auf einen Gegner springt.
     *
     * @returns {void}
     */
    checkJumpOnEnemies() {
        if (!this.isCharacterFalling()) {
            return;
        }

        const enemy = this.findJumpedEnemy();

        if (enemy) {
            this.processJumpOnEnemy(enemy);
        }
    },

    /**
     * Prüft, ob Pepe gerade nach unten fällt.
     *
     * @returns {boolean}
     */
    isCharacterFalling() {
        return (
            this.character.speedY > 0 &&
            this.character.isAboveGround()
        );
    },

    /**
     * Sucht einen Gegner, auf den Pepe gesprungen ist.
     *
     * @returns {Chicken|SmallChicken|undefined}
     */
    findJumpedEnemy() {
        return this.enemies.find((enemy) => {
            return this.canJumpOnEnemy(enemy);
        });
    },

    /**
     * Prüft einen Sprungtreffer gegen einen Gegner.
     *
     * @param {MovableObject} enemy
     * @returns {boolean}
     */
    canJumpOnEnemy(enemy) {
        if (!this.isValidStompEnemy(enemy)) {
            return false;
        }

        const characterBox =
            this.character.getHitbox();

        const enemyBox =
            enemy.getHitbox();

        return this.hasStompCollision(
            characterBox,
            enemyBox
        );
    },

    /**
     * Prüft, ob der Gegner angesprungen werden darf.
     *
     * @param {MovableObject} enemy
     * @returns {boolean}
     */
    isValidStompEnemy(enemy) {
        return (
            this.isLivingNormalEnemy(enemy) &&
            this.isCharacterFalling()
        );
    },

    /**
     * Prüft die vollständige Sprungkollision.
     *
     * @param {Object} characterBox
     * @param {Object} enemyBox
     * @returns {boolean}
     */
    hasStompCollision(
        characterBox,
        enemyBox
    ) {
        return (
            this.hasHorizontalStompOverlap(
                characterBox,
                enemyBox
            ) &&
            this.hasVerticalStompOverlap(
                characterBox,
                enemyBox
            )
        );
    },

    /**
     * Prüft die horizontale Überschneidung.
     *
     * @param {Object} characterBox
     * @param {Object} enemyBox
     * @returns {boolean}
     */
    hasHorizontalStompOverlap(
        characterBox,
        enemyBox
    ) {
        return (
            characterBox.right >
                enemyBox.left &&
            characterBox.left <
                enemyBox.right
        );
    },

    /**
     * Prüft die vertikale Sprungkollision.
     *
     * @param {Object} characterBox
     * @param {Object} enemyBox
     * @returns {boolean}
     */
    hasVerticalStompOverlap(
        characterBox,
        enemyBox
    ) {
        const previousBottom =
            characterBox.bottom -
            this.character.speedY;

        const tolerance = 18;

        return (
            previousBottom <=
                enemyBox.top + tolerance &&
            characterBox.bottom >=
                enemyBox.top &&
            characterBox.bottom <=
                enemyBox.bottom
        );
    },

    /**
     * Tötet den angesprungenen Gegner.
     *
     * @param {Chicken|SmallChicken} enemy
     * @returns {void}
     */
    processJumpOnEnemy(enemy) {
        enemy.die();
        this.placeCharacterAboveEnemy(enemy);
        this.bounceCharacter();
        this.character.resetIdleTimer();
    },

    /**
     * Positioniert Pepe oberhalb des Gegners.
     *
     * @param {Chicken|SmallChicken} enemy
     * @returns {void}
     */
    placeCharacterAboveEnemy(enemy) {
        const enemyBox = enemy.getHitbox();

        this.character.y =
            enemyBox.top -
            this.character.height +
            this.character.offset.bottom -
            1;
    },

    /**
     * Lässt Pepe nach dem Treffer abprallen.
     *
     * @returns {void}
     */
    bounceCharacter() {
        this.character.speedY = -12;
    },

    /**
     * Prüft Berührungen mit normalen Gegnern.
     *
     * @returns {void}
     */
    checkCharacterEnemyCollisions() {
        this.enemies.forEach((enemy) => {
            this.checkSingleEnemyCollision(enemy);
        });
    },

    /**
     * Prüft eine einzelne Gegnerkollision.
     *
     * @param {MovableObject} enemy
     * @returns {void}
     */
    checkSingleEnemyCollision(enemy) {
        if (!this.canEnemyDamageCharacter(enemy)) {
            return;
        }

        if (this.character.isColliding(enemy)) {
            this.damageCharacter();
        }
    },

    /**
     * Prüft, ob ein Gegner Pepe verletzen darf.
     *
     * @param {MovableObject} enemy
     * @returns {boolean}
     */
    canEnemyDamageCharacter(enemy) {
        return (
            this.isLivingNormalEnemy(enemy) &&
            !this.canJumpOnEnemy(enemy)
        );
    },

    /**
     * Prüft die Berührung mit dem Endboss.
     *
     * @returns {void}
     */
    checkCharacterBossCollision() {
        const boss = this.getEndboss();

        if (!this.canBossDamageCharacter(boss)) {
            return;
        }

        if (this.character.isColliding(boss)) {
            this.damageCharacter();
        }
    },

    /**
     * Prüft, ob der Endboss Pepe verletzen darf.
     *
     * @param {Endboss|undefined} boss
     * @returns {boolean}
     */
    canBossDamageCharacter(boss) {
        return Boolean(
            boss &&
            !boss.isDead &&
            boss.isActivated
        );
    },

    /**
     * Fügt Pepe Schaden zu.
     *
     * @returns {void}
     */
    damageCharacter() {
        if (!this.canCharacterReceiveDamage()) {
            return;
        }

        this.lastCharacterHit = Date.now();
        this.character.hit(20);
        this.character.resetIdleTimer();
        this.updateHealthBar();

        if (this.character.isDead()) {
            this.finishGameWithLoss();
        }
    },

    /**
     * Prüft den Schadens-Cooldown.
     *
     * @returns {boolean}
     */
    canCharacterReceiveDamage() {
        return (
            Date.now() -
                this.lastCharacterHit >=
            this.characterHitCooldown
        );
    },

    /**
     * Entfernt tote normale Gegner.
     *
     * @returns {void}
     */
    removeDeadEnemies() {
        this.enemies = this.enemies.filter(
            (enemy) => {
                if (enemy instanceof Endboss) {
                    return true;
                }

                return !enemy.removalReady;
            }
        );
    },

    /**
     * Entfernt abgeschlossene Wurfflaschen.
     *
     * @returns {void}
     */
    removeFinishedBottles() {
        this.throwableObjects =
            this.throwableObjects.filter(
                (bottle) => {
                    return !bottle.removeFromWorld;
                }
            );
    },

    /**
     * Aktualisiert Pepes Lebensanzeige.
     *
     * @returns {void}
     */
    updateHealthBar() {
        this.healthBar.setPercentage(
            this.character.energy
        );
    },

    /**
     * Aktualisiert die Münzanzeige.
     *
     * @returns {void}
     */
    updateCoinBar() {
        const percentage =
            this.calculatePercentage(
                this.coinCount,
                this.maxCoins
            );

        this.coinBar.setPercentage(
            percentage
        );
    },

    /**
     * Aktualisiert die Flaschenanzeige.
     *
     * @returns {void}
     */
    updateBottleBar() {
        const percentage =
            this.calculatePercentage(
                this.bottleCount,
                this.maxBottles
            );

        this.bottleBar.setPercentage(
            percentage
        );
    },

    /**
     * Aktualisiert die Lebensanzeige des Endbosses.
     *
     * @returns {void}
     */
    updateBossBar() {
        const boss = this.getEndboss();

        if (!boss) {
            return;
        }

        const percentage =
            this.calculatePercentage(
                boss.energy,
                boss.maxEnergy
            );

        this.bossBar.setPercentage(
            percentage
        );
    },

    /**
     * Berechnet einen Prozentwert.
     *
     * @param {number} value
     * @param {number} maximum
     * @returns {number}
     */
    calculatePercentage(value, maximum) {
        if (maximum <= 0) {
            return 0;
        }

        return value / maximum * 100;
    }
});