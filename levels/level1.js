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
    endboss.leftBoundary = 3000;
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
    return [createEnemy(new Chicken(),650),createEnemy(new SmallChicken(),1050),createEnemy(new Chicken(),1450),createEnemy(new Chicken(),1850),createEnemy(new SmallChicken(),2250),createEnemy(new Chicken(),2650),createEnemy(new SmallChicken(),3100),createEnemy(new Chicken(),3500),createEnemy(new Chicken(),3950),createEnemy(new SmallChicken(),4350),createEnemy(new Chicken(),4750),endboss];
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
        createCoin(450, 180),
        createCoin(850, 120),
        createCoin(1250, 210),
        createCoin(1700, 140),
        createCoin(2150, 200),
        createCoin(2600, 130),
        createCoin(3050, 190),
        createCoin(3500, 120),
        createCoin(4000, 200),
        createCoin(4550, 140)
    ];
}


/**
 * Creates one larger coin with a precise collision box.
 *
 * @param {number} x Horizontal position.
 * @param {number} y Vertical position.
 * @returns {CollectableObjects}
 */
function createCoin(x, y) {
    const coin = new CollectableObjects(x, y);
    coin.width = 90;
    coin.height = 90;
    coin.offset = { top: 40, right: 40, bottom: 40, left: 40 };
    return coin;
}

/**
 * Creates all collectable bottles.
 *
 * @returns {CollectableObjects[]}
 */
function createBottles() {
    return [createBottle(350),createBottle(700),createBottle(1050),createBottle(1400),createBottle(1750),createBottle(2100),createBottle(2450),createBottle(2800),createBottle(3150),createBottle(3500),createBottle(3850),createBottle(4200),createBottle(4550),createBottle(4900),createBottle(5250)];
}

/**
 * Creates one bottle on the ground.
 *
 * @param {number} x Horizontal position.
 * @returns {CollectableObjects}
 */
function createBottle(x) {
    const bottle = new CollectableObjects(x,350);
    const randomImage = bottle.IMAGES_BOTTLES[Math.floor(Math.random() * bottle.IMAGES_BOTTLES.length)];
    bottle.isCoin = false;
    bottle.loadImage(randomImage);
    bottle.width = 100;
    bottle.height = 100;
    bottle.offset = {top:18,right:25,bottom:8,left:25}
    ;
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
    return [-720,0,720,1440,2160,2880,3600,4320,5040,5760,6480];
}

/**
 * Creates one complete background section.
 *
 * @param {number} x Horizontal position.
 * @param {number} index Section index.
 * @returns {BackgroundObject[]}
 */
function createBackgroundLayers(x, index) {
    const paths = getBackgroundLayerPaths(index);
    return paths.map((path) => createBackgroundObject(path, x));
}

function getBackgroundLayerPaths(index) {
    const imageNumber = index % 2 === 1 ? "1" : "2";
    const secondImage = index % 2 === 1 ? "1.png" : "full.png";
    return [
        "img/5_background/layers/air.png",
        `img/5_background/layers/3_third_layer/${imageNumber}.png`,
        `img/5_background/layers/2_second_layer/${secondImage}`,
        `img/5_background/layers/1_first_layer/${imageNumber}.png`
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
