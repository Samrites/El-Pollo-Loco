class MovableObject extends DrawableObject {
    speed = 0.15;
    otherDirection = false;
    world = null;

    speedY = 0;
    acceleration = 2.5;
    energy = 100;
    lastHit = 0;

    intervalIds = [];
    timeoutIds = [];

    offset = {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
    };

    /**
     * Bewegt das Objekt nach rechts.
     *
     * @returns {void}
     */
    moveRight() {
        if (!this.canMove()) {
            return;
        }

        this.x += this.speed;
    }

    /**
     * Bewegt das Objekt nach links.
     *
     * @returns {void}
     */
    moveLeft() {
        if (!this.canMove()) {
            return;
        }

        this.x -= this.speed;
    }

    /**
     * Prüft, ob sich das Objekt bewegen darf.
     *
     * @returns {boolean}
     */
    canMove() {
        return (
            !this.world ||
            !this.world.gameEnded
        );
    }

    /**
     * Spielt eine Bildanimation ab.
     *
     * Die Bilder werden aus dem bereits geladenen
     * Bildspeicher verwendet. Dadurch entsteht
     * kein unnötiges Nachladen und weniger Flackern.
     *
     * @param {string[]} images Bildpfade der Animation.
     * @returns {void}
     */
    playAnimation(images) {
        if (
            !Array.isArray(images) ||
            images.length === 0
        ) {
            return;
        }

        const index =
            this.currentImage % images.length;

        const imagePath =
            images[index];

        const image =
            this.imageCache[imagePath];

        if (image) {
            this.img = image;
        }

        this.currentImage++;
    }

    /**
     * Wendet Schwerkraft auf das Objekt an.
     *
     * Ein negativer speedY-Wert bewegt das Objekt
     * nach oben. Ein positiver Wert bewegt es nach unten.
     *
     * @returns {void}
     */
    applyGravity() {
        this.startInterval(() => {
            if (this.shouldApplyGravity()) {
                this.updateVerticalPosition();
            }
        }, 1000 / 25);
    }

    /**
     * Prüft, ob die Schwerkraft angewendet werden soll.
     *
     * @returns {boolean}
     */
    shouldApplyGravity() {
        if (
            this.world &&
            this.world.gameEnded
        ) {
            return false;
        }

        return (
            this.isAboveGround() ||
            this.speedY < 0
        );
    }

    /**
     * Aktualisiert die vertikale Position.
     *
     * @returns {void}
     */
    updateVerticalPosition() {
        this.y += this.speedY;
        this.speedY += this.acceleration;
        this.keepObjectOnGround();
    }

    /**
     * Verhindert, dass das Objekt unter den Boden fällt.
     *
     * @returns {void}
     */
    keepObjectOnGround() {
        const groundY =
            this.getGroundY();

        if (this.y < groundY) {
            return;
        }

        this.y = groundY;
        this.speedY = 0;
    }

    /**
     * Prüft, ob sich das Objekt über dem Boden befindet.
     *
     * @returns {boolean}
     */
    isAboveGround() {
        return this.y < this.getGroundY();
    }

    /**
     * Gibt die Bodenposition des Objekts zurück.
     *
     * Jede Klasse kann einen eigenen groundY-Wert setzen.
     *
     * @returns {number}
     */
    getGroundY() {
        if (
            typeof this.groundY ===
            'number'
        ) {
            return this.groundY;
        }

        return 160;
    }

    /**
     * Startet und speichert ein Intervall.
     *
     * @param {Function} callback Auszuführende Funktion.
     * @param {number} delay Abstand in Millisekunden.
     * @returns {number}
     */
    startInterval(callback, delay) {
        const intervalId =
            setInterval(callback, delay);

        this.intervalIds.push(
            intervalId
        );

        return intervalId;
    }

    /**
     * Startet und speichert einen Timeout.
     *
     * @param {Function} callback Auszuführende Funktion.
     * @param {number} delay Verzögerung in Millisekunden.
     * @returns {number}
     */
    startTimeout(callback, delay) {
        const timeoutId =
            setTimeout(() => {
                this.removeTimeoutId(
                    timeoutId
                );

                callback();
            }, delay);

        this.timeoutIds.push(
            timeoutId
        );

        return timeoutId;
    }

    /**
     * Entfernt einen abgeschlossenen Timeout
     * aus der gespeicherten Liste.
     *
     * @param {number} timeoutId ID des Timeouts.
     * @returns {void}
     */
    removeTimeoutId(timeoutId) {
        this.timeoutIds =
            this.timeoutIds.filter(
                (savedId) => {
                    return savedId !== timeoutId;
                }
            );
    }

    /**
     * Stoppt alle gespeicherten Intervalle.
     *
     * @returns {void}
     */
    stopIntervals() {
        this.intervalIds.forEach(
            (intervalId) => {
                clearInterval(intervalId);
            }
        );

        this.intervalIds = [];
    }

    /**
     * Stoppt alle gespeicherten Timeouts.
     *
     * @returns {void}
     */
    stopTimeouts() {
        this.timeoutIds.forEach(
            (timeoutId) => {
                clearTimeout(timeoutId);
            }
        );

        this.timeoutIds = [];
    }

    /**
     * Gibt die Kollisionsbox des eigenen Objekts zurück.
     *
     * Die individuellen Offsets verhindern,
     * dass Kollisionen zu früh ausgelöst werden.
     *
     * @returns {{left:number,right:number,top:number,bottom:number}}
     */
    getHitbox() {
        const offset =
            this.getSafeOffset(this);

        return {
            left:
                this.x +
                offset.left,

            right:
                this.x +
                this.width -
                offset.right,

            top:
                this.y +
                offset.top,

            bottom:
                this.y +
                this.height -
                offset.bottom
        };
    }

    /**
     * Gibt die Kollisionsbox eines anderen Objekts zurück.
     *
     * @param {DrawableObject} object Anderes Spielobjekt.
     * @returns {{left:number,right:number,top:number,bottom:number}}
     */
    getObjectHitbox(object) {
        const offset =
            this.getSafeOffset(object);

        return {
            left:
                object.x +
                offset.left,

            right:
                object.x +
                object.width -
                offset.right,

            top:
                object.y +
                offset.top,

            bottom:
                object.y +
                object.height -
                offset.bottom
        };
    }

    /**
     * Gibt sichere Kollisionsabstände zurück.
     *
     * @param {DrawableObject} object Spielobjekt.
     * @returns {{top:number,right:number,bottom:number,left:number}}
     */
    getSafeOffset(object) {
        const offset =
            object && object.offset
                ? object.offset
                : {};

        return {
            top:
                Number.isFinite(offset.top)
                    ? offset.top
                    : 0,

            right:
                Number.isFinite(offset.right)
                    ? offset.right
                    : 0,

            bottom:
                Number.isFinite(offset.bottom)
                    ? offset.bottom
                    : 0,

            left:
                Number.isFinite(offset.left)
                    ? offset.left
                    : 0
        };
    }

    /**
     * Prüft die Kollision mit einem anderen Objekt.
     *
     * @param {DrawableObject} object Anderes Spielobjekt.
     * @returns {boolean}
     */
    isColliding(object) {
        if (
            !object ||
            object.removeFromWorld
        ) {
            return false;
        }

        const ownBox =
            this.getHitbox();

        const objectBox =
            this.getObjectHitbox(object);

        return this.boxesOverlap(
            ownBox,
            objectBox
        );
    }

    /**
     * Prüft, ob sich zwei Kollisionsboxen überschneiden.
     *
     * @param {Object} firstBox Erste Kollisionsbox.
     * @param {Object} secondBox Zweite Kollisionsbox.
     * @returns {boolean}
     */
    boxesOverlap(firstBox, secondBox) {
        return (
            firstBox.right >
                secondBox.left &&

            firstBox.left <
                secondBox.right &&

            firstBox.bottom >
                secondBox.top &&

            firstBox.top <
                secondBox.bottom
        );
    }

    /**
     * Reduziert die Energie des Objekts.
     *
     * @param {number} damage Höhe des Schadens.
     * @returns {void}
     */
    hit(damage = 20) {
        if (
            !Number.isFinite(damage) ||
            damage <= 0 ||
            this.isDead()
        ) {
            return;
        }

        this.energy = Math.max(
            0,
            this.energy - damage
        );

        this.lastHit = Date.now();
    }

    /**
     * Prüft, ob das Objekt gerade verletzt ist.
     *
     * @returns {boolean}
     */
    isHurt() {
        const timePassed =
            Date.now() - this.lastHit;

        return (
            this.lastHit > 0 &&
            timePassed < 600
        );
    }

    /**
     * Prüft, ob das Objekt keine Energie mehr besitzt.
     *
     * @returns {boolean}
     */
    isDead() {
        return this.energy <= 0;
    }

    /**
     * Stoppt alle Intervalle und Timeouts des Objekts.
     *
     * @returns {void}
     */
    stop() {
        this.stopIntervals();
        this.stopTimeouts();
        this.speedY = 0;
        this.world = null;
    }
}