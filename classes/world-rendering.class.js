Object.assign(World.prototype, {
    /**
     * Zeichnet einen vollständigen Frame.
     *
     * @returns {void}
     */
    draw() {
        if (!this.ctx || !this.canvas) {
            return;
        }

        this.clearCanvas();
        this.updateCamera();
        this.drawGameScene();
        this.scheduleNextFrame();
    },

    /**
     * Löscht den vorherigen Canvas-Inhalt.
     *
     * @returns {void}
     */
    clearCanvas() {
        this.ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );
    },

    /**
     * Aktualisiert die Kameraposition.
     *
     * Pepe bleibt ungefähr 100 Pixel vom linken Rand entfernt.
     * Am Levelende wird die Kamera gestoppt.
     *
     * @returns {void}
     */
    updateCamera() {
        if (!this.character) {
            this.camera_x = 0;
            return;
        }

        const desiredCamera =
            -this.character.x + 100;

        const minimumCamera =
            this.getMinimumCameraPosition();

        this.camera_x = Math.max(
            minimumCamera,
            Math.min(0, desiredCamera)
        );
    },

    /**
     * Berechnet die kleinste erlaubte Kameraposition.
     *
     * @returns {number}
     */
    getMinimumCameraPosition() {
        const levelWidth =
            Number.isFinite(this.level_end_x)
                ? this.level_end_x
                : this.canvas.width;

        return -Math.max(
            0,
            levelWidth - this.canvas.width
        );
    },

    /**
     * Zeichnet Spielwelt und feste Statusleisten.
     *
     * @returns {void}
     */
    drawGameScene() {
        this.drawWorldObjects();
        this.drawStatusBars();
    },

    /**
     * Zeichnet alle Objekte innerhalb der Spielwelt.
     *
     * Die Kamera beeinflusst nur die Spielwelt,
     * aber nicht die Statusleisten.
     *
     * @returns {void}
     */
    drawWorldObjects() {
        this.ctx.save();
        this.ctx.translate(this.camera_x, 0);

        this.drawBackgroundObjects();
        this.drawCollectableObjects();
        this.drawGameCharacters();

        this.ctx.restore();
    },

    /**
     * Zeichnet Hintergründe und Wolken.
     *
     * @returns {void}
     */
    drawBackgroundObjects() {
        this.addObjectsToMap(
            this.backgroundObjects
        );

        this.addObjectsToMap(
            this.clouds
        );
    },

    /**
     * Zeichnet Münzen und sammelbare Flaschen.
     *
     * @returns {void}
     */
    drawCollectableObjects() {
        this.addObjectsToMap(
            this.coins
        );

        this.addObjectsToMap(
            this.bottles
        );
    },

    /**
     * Zeichnet Gegner, Pepe und Wurfflaschen.
     *
     * @returns {void}
     */
    drawGameCharacters() {
        this.addObjectsToMap(
            this.enemies
        );

        this.addToMap(
            this.character
        );

        this.addObjectsToMap(
            this.throwableObjects
        );
    },

    /**
     * Zeichnet die festen Statusleisten.
     *
     * @returns {void}
     */
    drawStatusBars() {
        this.addToMap(
            this.healthBar
        );

        this.addToMap(
            this.coinBar
        );

        this.addToMap(
            this.bottleBar
        );

        this.drawBossBar();
    },

    /**
     * Zeichnet die Bossleiste nur im Bossbereich.
     *
     * @returns {void}
     */
    drawBossBar() {
        const boss = this.getEndboss();

        if (!this.shouldShowBossBar(boss)) {
            return;
        }

        this.addToMap(
            this.bossBar
        );
    },

    /**
     * Prüft, ob die Bossleiste sichtbar sein soll.
     *
     * @param {Endboss|undefined} boss
     * @returns {boolean}
     */
    shouldShowBossBar(boss) {
        if (!boss) {
            return false;
        }

        if (
            boss.isDead ||
            this.gameEnded
        ) {
            return false;
        }

        return (
            boss.isActivated ||
            this.character.x >=
                this.getBossBarActivationPoint(boss)
        );
    },

    /**
     * Berechnet den Startpunkt der Bossleiste.
     *
     * @param {Endboss} boss
     * @returns {number}
     */
    getBossBarActivationPoint(boss) {
        if (
            typeof boss.leftBoundary ===
            'number'
        ) {
            return boss.leftBoundary - 300;
        }

        return boss.x - 500;
    },

    /**
     * Startet den nächsten Zeichen-Frame.
     *
     * @returns {void}
     */
    scheduleNextFrame() {
        if (this.stopDrawing) {
            return;
        }

        this.animationFrameId =
            requestAnimationFrame(() => {
                this.draw();
            });
    },

    /**
     * Zeichnet alle Objekte eines Arrays.
     *
     * @param {DrawableObject[]} objects
     * @returns {void}
     */
    addObjectsToMap(objects) {
        if (!Array.isArray(objects)) {
            return;
        }

        objects.forEach((object) => {
            this.addToMap(object);
        });
    },

    /**
     * Zeichnet ein einzelnes Objekt.
     *
     * @param {DrawableObject} object
     * @returns {void}
     */
    addToMap(object) {
        if (!object || !object.img) {
            return;
        }

        if (object.otherDirection) {
            this.flipImage(object);
        }

        this.drawObject(object);

        if (object.otherDirection) {
            this.flipImageBack(object);
        }
    },

    /**
     * Ruft die Zeichenmethoden eines Objekts auf.
     *
     * @param {DrawableObject} object
     * @returns {void}
     */
    drawObject(object) {
        object.draw(this.ctx);

        if (
            typeof object.drawFrame ===
            'function'
        ) {
            object.drawFrame(this.ctx);
        }
    },

    /**
     * Spiegelt ein Objekt horizontal.
     *
     * @param {DrawableObject} object
     * @returns {void}
     */
    flipImage(object) {
        this.ctx.save();
        this.ctx.scale(-1, 1);

        object.x =
            object.x * -1 -
            object.width;
    },

    /**
     * Setzt die Spiegelung zurück.
     *
     * @param {DrawableObject} object
     * @returns {void}
     */
    flipImageBack(object) {
        object.x =
            (
                object.x +
                object.width
            ) * -1;

        this.ctx.restore();
    }
});