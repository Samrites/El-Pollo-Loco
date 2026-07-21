/**
 * Erstellt das erste Spiellevel.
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
 * Setzt die horizontale Position eines Gegners.
 *
 * @param {MovableObject} enemy
 * @param {number} x
 * @returns {MovableObject}
 */
function createEnemy(enemy, x) {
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
        (x, index) => {
            return createBackgroundLayers(
                x,
                index
            );
        }
    );
}

/**
 * Gibt alle Positionen der Hintergrundabschnitte zurück.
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
 * @param {number} x
 * @param {number} index
 * @returns {BackgroundObject[]}
 */
function createBackgroundLayers(x, index) {
    const imageNumber =
        index % 2 === 1 ? 1 : 2;

    return [
        createBackgroundObject(
            'img/5_background/layers/air.png',
            x
        ),
        createBackgroundObject(
            `img/5_background/layers/3_third_layer/${imageNumber}.png`,
            x
        ),
        createBackgroundObject(
            `img/5_background/layers/2_second_layer/${imageNumber}.png`,
            x
        ),
        createBackgroundObject(
            `img/5_background/layers/1_first_layer/${imageNumber}.png`,
            x
        )
    ];
}

/**
 * Erstellt ein einzelnes Hintergrundobjekt.
 *
 * @param {string} imagePath
 * @param {number} x
 * @returns {BackgroundObject}
 */
function createBackgroundObject(
    imagePath,
    x
) {
    return new BackgroundObject(
        imagePath,
        x
    );
}

/**
 * Erstellt alle sammelbaren Münzen.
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
        new Bottle(550, 360),
        new Bottle(1150, 360),
        new Bottle(1750, 360),
        new Bottle(2350, 360),
        new Bottle(2950, 360),
        new Bottle(3550, 360),
        new Bottle(4150, 360),
        new Bottle(4750, 360),
        new Bottle(5150, 360)
    ];
}