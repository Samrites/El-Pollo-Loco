/**
 * Erstellt das erste Level.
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
 * Erstellt und positioniert den Endboss.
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
 * Erstellt alle Gegner des Levels.
 *
 * @param {Endboss} endboss
 * @returns {MovableObject[]}
 */
function createEnemies(endboss) {
    return [
        placeEnemy(new Chicken(), 650),
        placeEnemy(new SmallChicken(1050), 1050),
        placeEnemy(new Chicken(), 1450),
        placeEnemy(new Chicken(), 1850),
        placeEnemy(new SmallChicken(2250), 2250),
        placeEnemy(new Chicken(), 2650),
        placeEnemy(new SmallChicken(3100), 3100),
        placeEnemy(new Chicken(), 3500),
        placeEnemy(new Chicken(), 3950),
        placeEnemy(new SmallChicken(4350), 4350),
        placeEnemy(new Chicken(), 4750),
        endboss
    ];
}

/**
 * Setzt die X-Position eines Gegners.
 *
 * @param {MovableObject} enemy
 * @param {number} x
 * @returns {MovableObject}
 */
function placeEnemy(enemy, x) {
    enemy.x = x;
    return enemy;
}

/**
 * Erstellt alle Wolken.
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
 * Erstellt alle Hintergrundobjekte.
 *
 * @returns {BackgroundObject[]}
 */
function createBackgroundObjects() {
    return createBackgroundPositions().flatMap(
        (x, index) => createBackgroundLayerSet(index, x)
    );
}

/**
 * Gibt alle Hintergrundpositionen zurück.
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
 * Erstellt einen vollständigen Hintergrundabschnitt.
 *
 * @param {number} index
 * @param {number} x
 * @returns {BackgroundObject[]}
 */
function createBackgroundLayerSet(index, x) {
    const imageNumber = index % 2 === 1 ? 1 : 2;

    return [
        createAirLayer(x),
        createThirdLayer(x, imageNumber),
        createSecondLayer(x, imageNumber),
        createFirstLayer(x, imageNumber)
    ];
}

/**
 * Erstellt die Luftschicht.
 *
 * @param {number} x
 * @returns {BackgroundObject}
 */
function createAirLayer(x) {
    return new BackgroundObject(
        'img/5_background/layers/air.png',
        x
    );
}

/**
 * Erstellt die dritte Hintergrundschicht.
 *
 * @param {number} x
 * @param {number} imageNumber
 * @returns {BackgroundObject}
 */
function createThirdLayer(x, imageNumber) {
    return new BackgroundObject(
        `img/5_background/layers/3_third_layer/${imageNumber}.png`,
        x
    );
}

/**
 * Erstellt die zweite Hintergrundschicht.
 *
 * @param {number} x
 * @param {number} imageNumber
 * @returns {BackgroundObject}
 */
function createSecondLayer(x, imageNumber) {
    return new BackgroundObject(
        `img/5_background/layers/2_second_layer/${imageNumber}.png`,
        x
    );
}

/**
 * Erstellt die erste Hintergrundschicht.
 *
 * @param {number} x
 * @param {number} imageNumber
 * @returns {BackgroundObject}
 */
function createFirstLayer(x, imageNumber) {
    return new BackgroundObject(
        `img/5_background/layers/1_first_layer/${imageNumber}.png`,
        x
    );
}

/**
 * Erstellt alle Münzen.
 *
 * @returns {Coin[]}
 */
function createCoins() {
    return [
        new Coin(400, 260),
        new Coin(850, 220),
        new Coin(1250, 280),
        new Coin(1700, 210),
        new Coin(2150, 260),
        new Coin(2600, 190),
        new Coin(3050, 270),
        new Coin(3500, 210),
        new Coin(4000, 260),
        new Coin(4500, 190)
    ];
}

/**
 * Erstellt alle sammelbaren Flaschen.
 *
 * @returns {Bottle[]}
 */
function createBottles() {
    return [
        new Bottle(550, 340),
        new Bottle(1150, 340),
        new Bottle(1750, 340),
        new Bottle(2350, 340),
        new Bottle(2950, 340),
        new Bottle(3550, 340),
        new Bottle(4150, 340),
        new Bottle(4750, 340),
        new Bottle(5150, 340)
    ];
}