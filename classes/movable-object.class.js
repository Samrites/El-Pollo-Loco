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
        if (!images || images.length === 0) {return;}
        const index = this.currentImage % images.length;
        const path = images[index];
        const cachedImage = this.imageCache[path];
        if (cachedImage) {this.img = cachedImage;}
        this.currentImage++;
    }

    /**
     * Makes the object jump.
     *
     * @returns {void}
     */
}
