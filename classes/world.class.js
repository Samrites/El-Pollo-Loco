class World {
    character;
    level;

    enemies = [];
    clouds = [];
    coins = [];
    bottles = [];
    backgroundObjects = [];
    throwableObjects = [];

    canvas;
    ctx;
    keyboard;

    healthBar;
    coinBar;
    bottleBar;
    bossBar;

    gameInterval = null;
    animationFrameId = null;
    endGameTimeout = null;

    camera_x = 0;
    level_end_x = 6000;

    coinCount = 0;
    bottleCount = 0;
    maxCoins = 0;
    maxBottles = 0;

    lastCharacterHit = 0;
    characterHitCooldown = 1000;

    canThrow = true;
    gameEnded = false;
    stopDrawing = false;

    /**
     * Erstellt eine neue Spielwelt.
     *
     * @param {HTMLCanvasElement} canvas
     * @param {Keyboard} keyboard
     */
    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.keyboard = keyboard;

        this.createWorld();
        this.createStatusBars();
        this.connectObjectsToWorld();
        this.run();
        this.draw();
    }

    /**
     * Erstellt Spielfigur und Levelobjekte.
     *
     * @returns {void}
     */
    createWorld() {
        this.character = new Character();
        this.level = createLevel1();

        this.enemies = this.level.enemies;
        this.clouds = this.level.clouds;
        this.coins = this.level.coins;
        this.bottles = this.level.bottles;
        this.backgroundObjects =
            this.level.backgroundObjects;

        this.level_end_x =
            this.level.level_end_x;

        this.maxCoins = this.coins.length;
        this.maxBottles = this.bottles.length;
    }

    /**
     * Erstellt alle Statusleisten.
     *
     * @returns {void}
     */
    createStatusBars() {
        this.healthBar = new StatusBar(
            'health',
            20,
            0,
            100
        );

        this.coinBar = new StatusBar(
            'coin',
            20,
            45,
            0
        );

        this.bottleBar = new StatusBar(
            'bottle',
            20,
            90,
            0
        );

        this.bossBar = new StatusBar(
            'boss',
            this.canvas.width - 220,
            60,
            100
        );
    }

    /**
     * Verbindet aktive Objekte mit der Spielwelt.
     *
     * @returns {void}
     */
    connectObjectsToWorld() {
        this.character.world = this;
        this.connectObjects(this.enemies);
        this.connectObjects(this.clouds);
    }

    /**
     * Verbindet alle Objekte eines Arrays mit der World.
     *
     * @param {MovableObject[]} objects
     * @returns {void}
     */
    connectObjects(objects) {
        if (!Array.isArray(objects)) {
            return;
        }

        objects.forEach((object) => {
            object.world = this;
        });
    }

    /**
     * Startet die zentrale Spiellogik.
     *
     * @returns {void}
     */
    run() {
        this.gameInterval = setInterval(() => {
            if (!this.gameEnded) {
                this.runGameChecks();
            }
        }, 1000 / 60);
    }

    /**
     * Führt alle regelmäßigen Prüfungen aus.
     *
     * @returns {void}
     */
    runGameChecks() {
        this.checkCollectableObjects();
        this.checkThrowObjects();
        this.checkThrowableCollisions();
        this.checkEnemyCollisions();
        this.removeFinishedObjects();
    }

    /**
     * Prüft Münzen und Flaschen.
     *
     * @returns {void}
     */
    checkCollectableObjects() {
        this.checkCoinCollisions();
        this.checkBottleCollisions();
    }

    /**
     * Prüft Kollisionen geworfener Flaschen.
     *
     * @returns {void}
     */
    checkThrowableCollisions() {
        this.checkBottleEnemyCollisions();
        this.checkBottleBossCollisions();
    }

    /**
     * Prüft Kollisionen mit Gegnern.
     *
     * @returns {void}
     */
    checkEnemyCollisions() {
        this.checkJumpOnEnemies();
        this.checkCharacterEnemyCollisions();
        this.checkCharacterBossCollision();
    }

    /**
     * Entfernt abgeschlossene Objekte.
     *
     * @returns {void}
     */
    removeFinishedObjects() {
        this.removeDeadEnemies();
        this.removeFinishedBottles();
    }

    /**
     * Gibt den Endboss zurück.
     *
     * @returns {Endboss|undefined}
     */
    getEndboss() {
        return this.enemies.find((enemy) => {
            return enemy instanceof Endboss;
        });
    }

    /**
     * Prüft, ob ein Gegner ein normales Huhn ist.
     *
     * @param {MovableObject} enemy
     * @returns {boolean}
     */
    isNormalEnemy(enemy) {
        return (
            enemy instanceof Chicken ||
            enemy instanceof SmallChicken
        );
    }
}