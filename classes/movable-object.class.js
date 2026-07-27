class MovableObject extends DrawableObject {
    speed = 0.15;
    otherDirection = false;
    speedY = 0;
    acceleration = 2.5;
    energy = 100;
    lastHit = 0;
    offset = {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
    };

    intervals = [];
    timeouts = [];

    /**
     * Applies gravity to the object.
     *
     * Negative vertical speed moves the object upward.
     *
     * @returns {void}
     */
    applyGravity() {
        this.startInterval(() => {
            if (!this.canApplyGravity()) {
                return;
            }

            this.y += this.speedY;
            this.speedY += this.acceleration;
            this.keepOnGround();
        }, 1000 / 25);
    }

    /**
     * Checks whether gravity can be applied.
     *
     * @returns {boolean}
     */
    canApplyGravity() {
        if (this.world && this.world.gameEnded) {
            return false;
        }

        return (
            this.isAboveGround() ||
            this.speedY < 0
        );
    }

    /**
     * Keeps the object on its ground position.
     *
     * @returns {void}
     */
    keepOnGround() {
        const groundY = this.getGroundY();

        if (this.y > groundY) {
            this.y = groundY;
            this.speedY = 0;
        }
    }

    /**
     * Starts and stores an interval.
     *
     * @param {Function} callback Function executed by the interval.
     * @param {number} milliseconds Interval duration.
     * @returns {number}
     */
    startInterval(callback, milliseconds) {
        const intervalId = setInterval(
            callback,
            milliseconds
        );

        this.intervals.push(intervalId);
        return intervalId;
    }

    /**
     * Starts and stores a timeout.
     *
     * @param {Function} callback Function executed by the timeout.
     * @param {number} milliseconds Timeout duration.
     * @returns {number}
     */
    startTimeout(callback, milliseconds) {
        const timeoutId = setTimeout(
            callback,
            milliseconds
        );

        this.timeouts.push(timeoutId);
        return timeoutId;
    }

    /**
     * Provides compatibility with classes using trackInterval.
     *
     * @param {Function} callback Function executed by the interval.
     * @param {number} milliseconds Interval duration.
     * @returns {number}
     */
    trackInterval(callback, milliseconds) {
        return this.startInterval(
            callback,
            milliseconds
        );
    }

    /**
     * Provides compatibility with classes using trackTimeout.
     *
     * @param {Function} callback Function executed by the timeout.
     * @param {number} milliseconds Timeout duration.
     * @returns {number}
     */
    trackTimeout(callback, milliseconds) {
        return this.startTimeout(
            callback,
            milliseconds
        );
    }

    /**
     * Clears all stored intervals.
     *
     * @returns {void}
     */
    clearIntervals() {
        this.intervals.forEach((intervalId) => {
            clearInterval(intervalId);
        });

        this.intervals = [];
    }

    /**
     * Clears all stored timeouts.
     *
     * @returns {void}
     */
    clearTimeouts() {
        this.timeouts.forEach((timeoutId) => {
            clearTimeout(timeoutId);
        });

        this.timeouts = [];
    }

    /**
     * Checks whether the object is above the ground.
     *
     * @returns {boolean}
     */
    isAboveGround() {
        return this.y < this.getGroundY();
    }

    /**
     * Returns the ground position of the object.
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
     * Checks whether the object can move.
     *
     * @returns {boolean}
     */
    canMove() {
        return !(
            this.world &&
            this.world.gameEnded
        );
    }

    /**
     * Moves the object to the right.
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
     * Moves the object to the left.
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
     * Plays an animation from the provided image paths.
     *
     * @param {string[]} images Animation image paths.
     * @returns {void}
     */
    playAnimation(images) {
        if (!images || images.length === 0) {
            return;
        }

        const index =
            this.currentImage %
            images.length;

        const path = images[index];
        const cachedImage = this.imageCache[path];

        if (cachedImage) {
            this.img = cachedImage;
        }

        this.currentImage++;
    }

    /**
     * Makes the object jump.
     *
     * @returns {void}
     */
    jump() {
        this.speedY = -24;
    }

    /**
     * Checks whether this object collides with another object.
     *
     * @param {MovableObject} object Collision target.
     * @returns {boolean}
     */
    isColliding(object) {
        if (!object) {
            return false;
        }

        const ownBox = this.getCollisionBox();
        const targetBox = object.getCollisionBox
            ? object.getCollisionBox()
            : this.createDefaultCollisionBox(object);

        return (
            ownBox.right > targetBox.left &&
            ownBox.left < targetBox.right &&
            ownBox.bottom > targetBox.top &&
            ownBox.top < targetBox.bottom
        );
    }

    /**
     * Returns the collision box using the object's offsets.
     *
     * @returns {{
     * left:number,
     * right:number,
     * top:number,
     * bottom:number
     * }}
     */
    getCollisionBox() {
        const offset = this.getOffset();

        return {
            left: this.x + offset.left,
            right:
                this.x +
                this.width -
                offset.right,
            top: this.y + offset.top,
            bottom:
                this.y +
                this.height -
                offset.bottom
        };
    }

    /**
     * Creates a collision box for an object without getCollisionBox.
     *
     * @param {MovableObject} object Target object.
     * @returns {{
     * left:number,
     * right:number,
     * top:number,
     * bottom:number
     * }}
     */
    createDefaultCollisionBox(object) {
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
     * Returns a complete offset object.
     *
     * @returns {{
     * top:number,
     * right:number,
     * bottom:number,
     * left:number
     * }}
     */
    getOffset() {
        return {
            top: this.offset?.top || 0,
            right: this.offset?.right || 0,
            bottom: this.offset?.bottom || 0,
            left: this.offset?.left || 0
        };
    }

    /**
     * Reduces the object's energy.
     *
     * @param {number} damage Amount of damage.
     * @returns {void}
     */
    hit(damage = 20) {
        if (this.energy <= 0) {
            return;
        }

        this.energy -= damage;
        this.energy = Math.max(0, this.energy);
        this.lastHit = Date.now();
    }

    /**
     * Checks whether the object was recently hurt.
     *
     * @returns {boolean}
     */
    isHurt() {
        const timePassed =
            Date.now() -
            this.lastHit;

        return (
            this.lastHit > 0 &&
            timePassed < 600
        );
    }

    /**
     * Checks whether the object is dead.
     *
     * @returns {boolean}
     */
    isDead() {
        return this.energy <= 0;
    }

    /**
     * Stops all stored intervals and timeouts.
     *
     * @returns {void}
     */
    stop() {
        this.clearIntervals();
        this.clearTimeouts();
    }

    /**
     * Disposes all running timers.
     *
     * @returns {void}
     */
    dispose() {
        this.stop();
    }
}