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
     * @param {HTMLCanvasElement} canvas Zeichenfläche des Spiels.
     * @param {Keyboard} keyboard Tastatursteuerung.
     */
    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.keyboard = keyboard;

        this.initializeWorld();
        this.run();
        this.draw();
    }

    /**
     * Erstellt und verbindet alle Bestandteile der Spielwelt.
     *
     * @returns {void}
     */
    initializeWorld() {
        this.resetWorldValues();
        this.createWorld();
        this.createStatusBars();
        this.connectObjectsToWorld();
        this.updateInitialStatusBars();
    }

    /**
     * Setzt veränderliche Spielwerte auf den Anfang zurück.
     *
     * @returns {void}
     */
    resetWorldValues() {
        this.coinCount = 0;
        this.bottleCount = 0;
        this.lastCharacterHit = 0;
        this.canThrow = true;
        this.gameEnded = false;
        this.stopDrawing = false;
        this.camera_x = 0;
        this.throwableObjects = [];
    }

    /**
     * Erstellt Spielfigur und ein neues Level.
     *
     * @returns {void}
     */
    createWorld() {
        this.character = new Character();
        this.level = createLevel1();

        this.enemies = this.level.enemies || [];
        this.clouds = this.level.clouds || [];
        this.coins = this.level.coins || [];
        this.bottles = this.level.bottles || [];
        this.backgroundObjects =
            this.level.backgroundObjects || [];

        this.setLevelEnd();
        this.setMaximumCollectables();
    }

    /**
     * Übernimmt das Levelende aus dem aktuellen Level.
     *
     * @returns {void}
     */
    setLevelEnd() {
        if (
            Number.isFinite(
                this.level.level_end_x
            )
        ) {
            this.level_end_x =
                this.level.level_end_x;
        }
    }

    /**
     * Speichert die maximale Anzahl der Sammelobjekte.
     *
     * @returns {void}
     */
    setMaximumCollectables() {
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
     * Setzt die Statusleisten auf die tatsächlichen Startwerte.
     *
     * @returns {void}
     */
    updateInitialStatusBars() {
        this.updateHealthBar();
        this.updateCoinBar();
        this.updateBottleBar();
        this.updateBossBar();
    }

    /**
     * Verbindet alle aktiven Objekte mit dieser Spielwelt.
     *
     * @returns {void}
     */
    connectObjectsToWorld() {
        this.character.world = this;

        this.connectObjects(this.enemies);
        this.connectObjects(this.clouds);
        this.connectObjects(this.coins);
        this.connectObjects(this.bottles);
    }

    /**
     * Verbindet alle Objekte eines Arrays mit der World.
     *
     * @param {DrawableObject[]} objects
     * @returns {void}
     */
    connectObjects(objects) {
        if (!Array.isArray(objects)) {
            return;
        }

        objects.forEach((object) => {
            if (object) {
                object.world = this;
            }
        });
    }

    /**
     * Startet die zentrale Spiellogik.
     *
     * Ein vorhandenes Intervall wird zuerst beendet,
     * damit nach einem Neustart nichts doppelt läuft.
     *
     * @returns {void}
     */
    run() {
        this.stopGameInterval();

        this.gameInterval = setInterval(() => {
            if (this.canRunGameChecks()) {
                this.runGameChecks();
            }
        }, 1000 / 60);
    }

    /**
     * Prüft, ob die Spiellogik weiterlaufen darf.
     *
     * @returns {boolean}
     */
    canRunGameChecks() {
        return (
            !this.gameEnded &&
            !this.stopDrawing
        );
    }

    /**
     * Führt alle regelmäßigen Spielprüfungen aus.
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
     * Prüft Münzen und sammelbare Flaschen.
     *
     * @returns {void}
     */
    checkCollectableObjects() {
        this.checkCoinCollisions();
        this.checkBottleCollisions();
    }

    /**
     * Prüft Treffer geworfener Flaschen.
     *
     * @returns {void}
     */
    checkThrowableCollisions() {
        this.checkBottleEnemyCollisions();
        this.checkBottleBossCollisions();
    }

    /**
     * Prüft Sprungtreffer und Gegnerschaden.
     *
     * Der Sprungtreffer wird zuerst geprüft,
     * damit Pepe beim Springen auf ein Huhn
     * nicht gleichzeitig Schaden bekommt.
     *
     * @returns {void}
     */
    checkEnemyCollisions() {
        this.checkJumpOnEnemies();
        this.checkCharacterEnemyCollisions();
        this.checkCharacterBossCollision();
    }

    /**
     * Entfernt abgeschlossene Spielobjekte.
     *
     * @returns {void}
     */
    removeFinishedObjects() {
        this.removeDeadEnemies();
        this.removeFinishedBottles();
    }

    /**
     * Gibt den Endboss des aktuellen Levels zurück.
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

    /**
     * Beendet das zentrale Spielintervall.
     *
     * Diese Methode ist wichtig für Spielende
     * und Neustart.
     *
     * @returns {void}
     */
    stopGameInterval() {
        if (!this.gameInterval) {
            return;
        }

        clearInterval(this.gameInterval);
        this.gameInterval = null;
    }

    /**
     * Stoppt das Zeichnen des nächsten Frames.
     *
     * @returns {void}
     */
    stopAnimationFrame() {
        if (!this.animationFrameId) {
            return;
        }

        cancelAnimationFrame(
            this.animationFrameId
        );

        this.animationFrameId = null;
    }

    /**
     * Stoppt die zentrale Spiellogik und das Zeichnen.
     *
     * @returns {void}
     */
    stopWorld() {
        this.stopGameInterval();
        this.stopAnimationFrame();
        this.stopDrawing = true;
    }
}