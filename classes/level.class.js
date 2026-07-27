class Level {
    enemies;
    clouds;
    backgroundObjects;
    coins;
    bottles;
    level_end_x = 6000;

    /**
     * Creates a level with all game objects.
     *
     * @param {MovableObject[]} enemies Enemies in the level.
     * @param {Cloud[]} clouds Clouds in the background.
     * @param {BackgroundObject[]} backgroundObjects Background layers.
     * @param {Coin[]} coins Collectable coins.
     * @param {Bottle[]} bottles Collectable bottles.
     */
    constructor(enemies, clouds, backgroundObjects, coins = [], bottles = []) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.coins = coins;
        this.bottles = bottles;
    }
}
