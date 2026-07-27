Object.assign(World.prototype, {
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
        this.throwableObjects.forEach((bottle) => {
            this.checkBottleEnemyHits(bottle, boss);
        });
    },

    checkBottleEnemyHits(bottle, boss) {
        if (bottle.hasSplashed) {
            return;
        }
        this.checkBottleChickenHits(bottle);
        this.checkBottleBossHit(bottle, boss);
    },

    /**
     * Checks whether a bottle hits a chicken.
     *
     * @param {ThrowableObject} bottle Thrown bottle.
     * @returns {void}
     */
    checkBottleChickenHits(bottle) {
        const enemy = this.findBottleHitChicken(bottle);
        if (!enemy) {
            return;
        }
        this.handleChickenBottleHit(enemy, bottle);
    },

    findBottleHitChicken(bottle) {
        return this.level.enemies.find((enemy) =>
            this.canBottleHitChicken(bottle, enemy)
        );
    },

    canBottleHitChicken(bottle, enemy) {
        return !bottle.hasSplashed &&
            this.isChickenEnemy(enemy) &&
            !this.isObjectDead(enemy) &&
            bottle.isColliding(enemy);
    },

    handleChickenBottleHit(enemy, bottle) {
        gameSounds.playEnemyHit();
        if (typeof enemy.die === "function") {
            enemy.die();
        }
        this.splashBottleAtImpact(bottle);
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
        if (!this.canBottleHitBoss(bottle, boss)) {
            return;
        }
        this.handleBossBottleHit(bottle, boss);
    },

    canBottleHitBoss(bottle, boss) {
        return !bottle.hasSplashed && boss &&
            !this.isObjectDead(boss) &&
            bottle.isColliding(boss);
    },

    handleBossBottleHit(bottle, boss) {
        gameSounds.playEndbossHit();
        if (typeof boss.takeHit === "function") {
            boss.takeHit();
        }
        this.statusBarEndboss.healthEndboss(boss.energy);
        this.splashBottleAtImpact(bottle);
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
        bottle.onImpact(false);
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
});
