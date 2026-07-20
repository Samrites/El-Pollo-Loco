class Level {
    enemies;
    clouds;
    backgroundObjects;
    coins;
    bottles;
    level_end_x;

    /**
     * Erstellt ein Level mit allen Spielobjekten.
     *
     * @param {MovableObject[]} enemies
     * @param {Cloud[]} clouds
     * @param {BackgroundObject[]} backgroundObjects
     * @param {Coin[]} coins
     * @param {Bottle[]} bottles
     * @param {number} levelEndX
     */
    constructor(
        enemies,
        clouds,
        backgroundObjects,
        coins,
        bottles,
        levelEndX = 6000
    ) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.coins = coins;
        this.bottles = bottles;
        this.level_end_x = levelEndX;
    }
}