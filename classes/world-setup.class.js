Object.assign(World.prototype, {
    /**
     * Creates all collectable objects.
     *
     * @returns {void}
     */
    setupCollectables() {
        this.collectableObjects = [];

        this.createCoins();
        this.createBottles();
    },

    /**
     * Creates all coins.
     *
     * @returns {void}
     */
    createCoins() {
        const positions = this.getCoinPositions();
        this.totalCoins = positions.length;
        positions.forEach(([x, y]) => this.addCoin(x, y));
    },

    /**
     * Returns all coin positions.
     *
     * @returns {number[][]}
     */
    getCoinPositions() {
        return [
            [450, 270], [700, 210], [950, 280],
            [1200, 170], [1450, 260], [1700, 200],
            [1950, 280], [2200, 180], [2450, 260],
            [2700, 210], [2950, 280], [3200, 170],
            [3450, 260], [3700, 200], [3950, 280],
            [4200, 180], [4450, 260], [4700, 210]
        ];
    },

    /**
     * Creates one coin with a precise collision box.
     *
     * @param {number} x Horizontal position.
     * @param {number} y Vertical position.
     * @returns {void}
     */
    addCoin(x, y) {
        const coin = new CollectableObjects(x, y);
        coin.isCoin = true;
        coin.width = 90;
        coin.height = 90;
        coin.offset = this.getCoinOffset();
        this.collectableObjects.push(coin);
    },

    /**
     * Returns the visible collision area of a coin.
     *
     * @returns {{top:number,right:number,bottom:number,left:number}}
     */
    getCoinOffset() {
        return { top: 22, right: 22, bottom: 22, left: 22 };
    },

    /**
     * Creates all collectable bottles.
     *
     * @returns {void}
     */
    createBottles() {
        const positions = this.getBottlePositions();
        this.totalBottles = positions.length;
        positions.forEach(([x, y], index) => {
            this.addBottle(x, y, index);
        });
    },

    /**
     * Returns all bottle positions.
     *
     * @returns {number[][]}
     */
    getBottlePositions() {
        return [
            [350, 350], [700, 350], [1050, 350],
            [1400, 350], [1750, 350], [2100, 350],
            [2450, 350], [2800, 350], [3150, 350],
            [3500, 350], [3850, 350], [4200, 350],
            [4550, 350], [4900, 350], [5250, 350]
        ];
    },

    /**
     * Creates one collectable bottle.
     *
     * @param {number} x Horizontal position.
     * @param {number} y Vertical position.
     * @param {number} index Bottle index.
     * @returns {void}
     */
    addBottle(x, y, index) {
        const bottle = new CollectableObjects(x, y);
        bottle.isCoin = false;
        bottle.loadImage(this.getBottleImage(bottle, index));
        bottle.width = 100;
        bottle.height = 100;
        bottle.offset = { top: 18, right: 25, bottom: 8, left: 25 };
        this.collectableObjects.push(bottle);
    },

    /**
     * Returns the alternating bottle image.
     *
     * @param {CollectableObjects} bottle Bottle object.
     * @param {number} index Bottle index.
     * @returns {string}
     */
    getBottleImage(bottle, index) {
        return bottle.IMAGES_BOTTLES[index % bottle.IMAGES_BOTTLES.length];
    },

    /**
     * Assigns the world reference to all active objects.
     *
     * @returns {void}
     */
    setWorld() {
        this.character.world = this;
        this.level.enemies.forEach((enemy) => {enemy.world = this;});
        this.level.clouds.forEach((cloud) => {cloud.world = this;});
        this.collectableObjects.forEach((object) => {object.world = this;});
    },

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
    },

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
        this.character.resetIdleTimer();

        const bottle =
            this.createThrowableBottle();

        this.throwableObjects.push(bottle);
    },

    /**
     * Checks whether the character can throw a bottle.
     *
     * @returns {boolean}
     */
    canThrowBottle() {
        if (!this.gameStarted || this.gameEnded || this.isPaused || this.character.isDead()) {return false;}
        if (!this.keyboard.D) {return false;}
        if (this.isThrowOnCooldown()) {return false;}
        return (this.statusBarBottles.bottles > 0);
    },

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
    },

    /**
     * Creates a throwable bottle next to the character.
     *
     * @returns {ThrowableObject}
     */
    createThrowableBottle() {
        const direction = this.character.otherDirection ?-1:1;
        const spawnX = direction === -1 ?this.character.x + 15:this.character.x + this.character.width - 65;
        const spawnY = this.character.y + 95;
        const bottle = new ThrowableObject(spawnX,spawnY,360,direction);
        bottle.world = this;
        return bottle;
    },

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
});
