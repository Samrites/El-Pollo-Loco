Object.assign(World.prototype, {
    /**
     * Checks collisions with coins and bottles.
     *
     * @returns {void}
     */
    checkCollectableCollisions() {
        if (!this.collectableObjects) return;
        this.collectableObjects = this.collectableObjects.filter((object) => {
            return this.keepCollectableObject(object);
        });
    },

    /**
     * Collects an object on collision and removes it from the level.
     *
     * @param {CollectableObjects} object Collectable object.
     * @returns {boolean}
     */
    keepCollectableObject(object) {
        if (!this.character.isColliding(object)) return true;
        if (object.isCoin) this.collectCoin();
        else this.collectBottle();
        return false;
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
        const maximumBottles = this.totalBottles || 1;
        const collectedBottles = this.statusBarBottles.bottles || 0;
        if (collectedBottles <= 0) return 0;
        const percentage = collectedBottles * (100 / maximumBottles);
        return Math.min(100, Math.max(20, percentage));
    },

    /**
     * Returns the collected coin percentage.
     *
     * @returns {number}
     */
    getCoinPercentage() {
        const maximumCoins = this.totalCoins || 1;
        const collectedCoins = this.statusBarCoins.coins || 0;
        if (collectedCoins <= 0) return 0;
        const percentage = collectedCoins * (100 / maximumCoins);
        return Math.min(100, Math.max(20, percentage));
    },
});
