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
        this.x += this.speed;
    }

    /**
     * Bewegt das Objekt nach links.
     *
     * @returns {void}
     */
    moveLeft() {
        this.x -= this.speed;
    }

    /**
     * Wendet Schwerkraft auf das Objekt an.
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
        if (this.world && this.world.gameEnded) {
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
        const groundY = this.getGroundY();

        if (this.y < groundY) {
            return;
        }

        this.y = groundY;
        this.speedY = 0;
    }

    /**
     * Prüft, ob das Objekt über dem Boden ist.
     *
     * @returns {boolean}
     */
    isAboveGround() {
        return this.y < this.getGroundY();
    }

    /**
     * Gibt die Bodenposition des Objekts zurück.
     *
     * @returns {number}
     */
    getGroundY() {
        if (typeof this.groundY === 'number') {
            return this.groundY;
        }

        return 160;
    }

    /**
     * Startet und speichert ein Intervall.
     *
     * @param {Function} callback
     * @param {number} delay
     * @returns {number}
     */
    startInterval(callback, delay) {
        const intervalId = setInterval(
            callback,
            delay
        );

        this.intervalIds.push(intervalId);
        return intervalId;
    }

    /**
     * Startet und speichert einen Timeout.
     *
     * @param {Function} callback
     * @param {number} delay
     * @returns {number}
     */
    startTimeout(callback, delay) {
        const timeoutId = setTimeout(() => {
            this.removeTimeoutId(timeoutId);
            callback();
        }, delay);

        this.timeoutIds.push(timeoutId);
        return timeoutId;
    }

    /**
     * Entfernt einen abgeschlossenen Timeout.
     *
     * @param {number} timeoutId
     * @returns {void}
     */
    removeTimeoutId(timeoutId) {
        this.timeoutIds = this.timeoutIds.filter(
            (savedId) => savedId !== timeoutId
        );
    }

    /**
     * Stoppt alle gespeicherten Intervalle.
     *
     * @returns {void}
     */
    stopIntervals() {
        this.intervalIds.forEach((intervalId) => {
            clearInterval(intervalId);
        });

        this.intervalIds = [];
    }

    /**
     * Stoppt alle gespeicherten Timeouts.
     *
     * @returns {void}
     */
    stopTimeouts() {
        this.timeoutIds.forEach((timeoutId) => {
            clearTimeout(timeoutId);
        });

        this.timeoutIds = [];
    }

    /**
     * Gibt die Kollisionsbox des Objekts zurück.
     *
     * @returns {{left:number,right:number,top:number,bottom:number}}
     */
    getHitbox() {
        return {
            left: this.x + this.offset.left,
            right:
                this.x +
                this.width -
                this.offset.right,
            top: this.y + this.offset.top,
            bottom:
                this.y +
                this.height -
                this.offset.bottom
        };
    }

    /**
     * Gibt die Kollisionsbox eines anderen Objekts zurück.
     *
     * @param {DrawableObject} object
     * @returns {{left:number,right:number,top:number,bottom:number}}
     */
    getObjectHitbox(object) {
        const offset = object.offset || {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
        };

        return {
            left: object.x + offset.left,
            right:
                object.x +
                object.width -
                offset.right,
            top: object.y + offset.top,
            bottom:
                object.y +
                object.height -
                offset.bottom
        };
    }

    /**
     * Prüft die Kollision mit einem anderen Objekt.
     *
     * @param {DrawableObject} object
     * @returns {boolean}
     */
    isColliding(object) {
        if (!object) {
            return false;
        }

        const ownBox = this.getHitbox();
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
     * @param {Object} firstBox
     * @param {Object} secondBox
     * @returns {boolean}
     */
    boxesOverlap(firstBox, secondBox) {
        return (
            firstBox.right > secondBox.left &&
            firstBox.left < secondBox.right &&
            firstBox.bottom > secondBox.top &&
            firstBox.top < secondBox.bottom
        );
    }

    /**
     * Reduziert die Energie des Objekts.
     *
     * @param {number} damage
     * @returns {void}
     */
    hit(damage = 20) {
        this.energy -= damage;

        if (this.energy <= 0) {
            this.energy = 0;
            return;
        }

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

        return timePassed < 600;
    }

    /**
     * Prüft, ob das Objekt keine Energie mehr hat.
     *
     * @returns {boolean}
     */
    isDead() {
        return this.energy <= 0;
    }

    /**
     * Stoppt Intervalle und Timeouts des Objekts.
     *
     * @returns {void}
     */
    stop() {
        this.stopIntervals();
        this.stopTimeouts();
        this.world = null;
    }
}