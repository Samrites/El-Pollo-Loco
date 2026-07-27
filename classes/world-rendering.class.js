Object.assign(World.prototype, {
    /**
     * Draws the current game frame.
     *
     * @returns {void}
     */
    draw() {
        if (this.stopDrawing) {
            return;
        }

        this.ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        if (this.drawStartOrEndScreen()) {
            this.loopDraw();
            return;
        }

        this.drawGameScene();
        this.loopDraw();
    },

    /**
     * Draws the start or end screen when required.
     *
     * @returns {boolean}
     */
    drawStartOrEndScreen() {
        if (!this.gameStarted) {
            this.drawOnlyStartScreen();
            return true;
        }

        if (this.gameEnded) {
            this.drawOnlyEndScreen();
            return true;
        }

        return false;
    },

    /**
     * Draws only the start screen.
     *
     * @returns {void}
     */
    drawOnlyStartScreen() {
        if (this.startScreen) {
            this.startScreen.draw(this.ctx);
        }
    },

    /**
     * Draws only the end screen.
     *
     * @returns {void}
     */
    drawOnlyEndScreen() {
        if (this.endScreen) {
            this.endScreen.draw(this.ctx);
        }
    },

    /**
     * Draws the complete game scene.
     *
     * @returns {void}
     */
    drawGameScene() {
        this.updateCameraPosition();

        this.ctx.save();
        this.ctx.translate(this.camera_x, 0);

        this.drawWorldObjects();
        this.addToMap(this.character);

        this.ctx.restore();

        this.drawStatusBars();
    },

    /**
     * Updates and limits the camera position.
     *
     * @returns {void}
     */
    updateCameraPosition() {
        const desiredCameraPosition =
            -this.character.x + 100;

        const maximumCameraMovement =
            Math.min(
                0,
                this.canvas.width -
                this.level.level_end_x
            );

        this.camera_x = Math.max(
            maximumCameraMovement,
            Math.min(0, desiredCameraPosition)
        );
    },

    /**
     * Draws all objects in the correct layer order.
     *
     * @returns {void}
     */
    drawWorldObjects() {
        this.drawAirBackground();
        this.addObjectsToMap(this.level.clouds);
        this.drawForegroundBackgrounds();

        this.addObjectsToMap(
            this.collectableObjects
        );

        this.addObjectsToMap(
            this.level.enemies
        );

        this.addObjectsToMap(
            this.throwableObjects
        );
    },

    /**
     * Draws the air background behind the clouds.
     *
     * @returns {void}
     */
    drawAirBackground() {
        const airBackgrounds =
            this.level.backgroundObjects.filter(
                (background) =>
                    this.isAirBackground(background)
            );

        this.addObjectsToMap(airBackgrounds);
    },

    /**
     * Draws all other background layers in front of the clouds.
     *
     * @returns {void}
     */
    drawForegroundBackgrounds() {
        const foregroundBackgrounds =
            this.level.backgroundObjects.filter(
                (background) =>
                    !this.isAirBackground(background)
            );

        this.addObjectsToMap(
            foregroundBackgrounds
        );
    },

    /**
     * Checks whether a background object uses the air layer.
     *
     * @param {BackgroundObject} background Background object.
     * @returns {boolean}
     */
    isAirBackground(background) {
        const imageSource =
            background.img?.src || "";

        return imageSource.includes(
            "/air.png"
        );
    },

    /**
     * Draws all fixed status bars.
     *
     * @returns {void}
     */
    drawStatusBars() {
        this.addToMap(this.statusBar);
        this.addToMap(this.statusBarCoins);
        this.addToMap(this.statusBarBottles);

        if (this.shouldShowEndbossBar()) {
            this.addToMap(
                this.statusBarEndboss
            );
        }
    },

    /**
     * Checks whether the endboss status bar should be visible.
     *
     * @returns {boolean}
     */
    shouldShowEndbossBar() {
        const boss = this.getEndboss?.();

        if (!boss || !this.character) {
            return false;
        }

        return (
            this.character.x >
            boss.x - 900
        );
    },

    /**
     * Starts the next animation frame.
     *
     * @returns {void}
     */
    loopDraw() {
        this.animationFrameId =
            requestAnimationFrame(() => {
                this.draw();
            });
    },

    /**
     * Draws multiple objects on the canvas.
     *
     * @param {DrawableObject[]} objects Objects to draw.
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
     * Draws one object on the canvas.
     *
     * @param {DrawableObject} object Object to draw.
     * @returns {void}
     */
    addToMap(object) {
        if (!object) {
            return;
        }

        if (object.otherDirection) {
            this.flipImage(object);
        }

        object.draw(this.ctx);
        object.drawFrame(this.ctx);

        if (object.otherDirection) {
            this.flipImageBack(object);
        }
    },

    /**
     * Flips an object horizontally.
     *
     * @param {DrawableObject} object Object to flip.
     * @returns {void}
     */
    flipImage(object) {
        this.ctx.save();
        this.ctx.translate(
            object.width,
            0
        );
        this.ctx.scale(-1, 1);
        object.x =
            object.x * -1;
    },

    /**
     * Restores the object after horizontal flipping.
     *
     * @param {DrawableObject} object Flipped object.
     * @returns {void}
     */
    flipImageBack(object) {
        object.x =
            object.x * -1;

        this.ctx.restore();
    }
});