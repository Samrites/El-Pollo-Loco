/**
 * Creates the first game level.
 *
 * @returns {Level}
 */
function createLevel1() {
    const endboss = createEndboss();

    return new Level(
        createEnemies(endboss),
        createClouds(),
        createBackgroundObjects(),
        createCoins(),
        createBottles(),
        6000
    );
}

/**
 * Creates and positions the endboss.
 *
 * @returns {Endboss}
 */
function createEndboss() {
    const endboss = new Endboss();

    endboss.x = 5650;
    endboss.leftBoundary = 5200;
    endboss.rightBoundary = 5850;

    return endboss;
}

/**
 * Creates all enemies in the level.
 *
 * @param {Endboss} endboss Endboss instance.
 * @returns {MovableObject[]}
 */
function createEnemies(endboss) {
    return [
        createEnemy(new Chicken(), 650),
        createEnemy(new SmallChicken(), 1050),
        createEnemy(new Chicken(), 1450),
        createEnemy(new Chicken(), 1850),
        createEnemy(new SmallChicken(), 2250),
        createEnemy(new Chicken(), 2650),
        createEnemy(new SmallChicken(), 3100),
        createEnemy(new Chicken(), 3500),
        createEnemy(new Chicken(), 3950),
        createEnemy(new SmallChicken(), 4350),
        createEnemy(new Chicken(), 4750),
        endboss
    ];
}

/**
 * Sets the horizontal enemy position.
 *
 * @param {MovableObject} enemy Enemy instance.
 * @param {number} x Horizontal position.
 * @returns {MovableObject}
 */
function createEnemy(enemy, x) {
    enemy.x = x;
    return enemy;
}

/**
 * Creates all collectable coins.
 *
 * @returns {CollectableObjects[]}
 */
function createCoins() {
    return [
        new CollectableObjects(450, 180),
        new CollectableObjects(850, 120),
        new CollectableObjects(1250, 210),
        new CollectableObjects(1700, 140),
        new CollectableObjects(2150, 200),
        new CollectableObjects(2600, 130),
        new CollectableObjects(3050, 190),
        new CollectableObjects(3500, 120),
        new CollectableObjects(4000, 200),
        new CollectableObjects(4550, 140)
    ];
}

/**
 * Creates all collectable bottles.
 *
 * @returns {CollectableObjects[]}
 */
function createBottles() {
    return [
        createBottle(700),
        createBottle(1150),
        createBottle(1600),
        createBottle(2050),
        createBottle(2500),
        createBottle(2950),
        createBottle(3400),
        createBottle(3850),
        createBottle(4300),
        createBottle(4800)
    ];
}

/**
 * Creates one bottle on the ground.
 *
 * @param {number} x Horizontal position.
 * @returns {CollectableObjects}
 */
function createBottle(x) {
    const bottle = new CollectableObjects(x, 350);

    const randomImage =
        bottle.IMAGES_BOTTLES[
            Math.floor(Math.random() * bottle.IMAGES_BOTTLES.length)
        ];

    bottle.isCoin = false;
    bottle.loadImage(randomImage);
    bottle.width = 70;
    bottle.height = 70;

    bottle.offset = {
        top: 10,
        right: 15,
        bottom: 5,
        left: 15
    };

    return bottle;
}

/**
 * Creates all clouds.
 *
 * @returns {Cloud[]}
 */
function createClouds() {
    return [
        new Cloud(0),
        new Cloud(650),
        new Cloud(1300),
        new Cloud(1950),
        new Cloud(2600),
        new Cloud(3250),
        new Cloud(3900),
        new Cloud(4550),
        new Cloud(5200),
        new Cloud(5850)
    ];
}

/**
 * Creates all background objects.
 *
 * @returns {BackgroundObject[]}
 */
function createBackgroundObjects() {
    return createBackgroundPositions().flatMap(
        (x, index) => createBackgroundLayers(x, index)
    );
}

/**
 * Returns all background section positions.
 *
 * @returns {number[]}
 */
function createBackgroundPositions() {
    return [
        -719,
        0,
        719,
        1438,
        2157,
        2876,
        3595,
        4314,
        5033,
        5752,
        6471
    ];
}

/**
 * Creates one complete background section.
 *
 * @param {number} x Horizontal position.
 * @param {number} index Section index.
 * @returns {BackgroundObject[]}
 */
function createBackgroundLayers(x, index) {
    const imageNumber = index % 2 === 1 ? "1" : "2";
    const secondLayerImage =
        index % 2 === 1 ? "1.png" : "full.png";

    return [
        createBackgroundObject(
            "img/5_background/layers/air.png",
            x
        ),
        createBackgroundObject(
            `img/5_background/layers/3_third_layer/${imageNumber}.png`,
            x
        ),
        createBackgroundObject(
            `img/5_background/layers/2_second_layer/${secondLayerImage}`,
            x
        ),
        createBackgroundObject(
            `img/5_background/layers/1_first_layer/${imageNumber}.png`,
            x
        )
    ];
}

/**
 * Creates one background object.
 *
 * @param {string} imagePath Image path.
 * @param {number} x Horizontal position.
 * @returns {BackgroundObject}
 */
function createBackgroundObject(imagePath, x) {
    return new BackgroundObject(imagePath, x);
}

const level1 = createLevel1();