class ThrowableObject extends MovableObject {
    IMAGE_BOTTLE_THROW = [
        "img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png",
        "img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png",
        "img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png",
        "img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png"
    ];

    IMAGE_BOTTLE_SPLASH = [
        "img/6_salsa_bottle/bottle_splash/1_bottle_splash.png",
        "img/6_salsa_bottle/bottle_splash/2_bottle_splash.png",
        "img/6_salsa_bottle/bottle_splash/3_bottle_splash.png",
        "img/6_salsa_bottle/bottle_splash/4_bottle_splash.png",
        "img/6_salsa_bottle/bottle_splash/5_bottle_splash.png",
        "img/6_salsa_bottle/bottle_splash/6_bottle_splash.png"
    ];

    /**
     * Creates and throws a salsa bottle.
     *
     * @param {number} x Horizontal start position.
     * @param {number} y Vertical start position.
     * @param {number} groundY Ground position.
     * @param {number} direction Throw direction.
     */
    constructor(x, y, groundY, direction) {
        super();

        this.loadImage(
            "img/6_salsa_bottle/1_salsa_bottle_on_ground.png"
        );

        this.loadImages(this.IMAGE_BOTTLE_THROW);
        this.loadImages(this.IMAGE_BOTTLE_SPLASH);

        this.initializeThrowProperties(
            x,
            y,
            groundY,
            direction
        );

        this.throw();
    }

    /**
     * Sets all properties required for the throw.
     *
     * @param {number} x Horizontal start position.
     * @param {number} y Vertical start position.
     * @param {number} groundY Ground position.
     * @param {number} direction Throw direction.
     * @returns {void}
     */
    initializeThrowProperties(x, y, groundY, direction) {
        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 70;
        this.groundY = groundY;
        this.direction = direction;
        this.hasSplashed = false;

        this.offset = {
            top: 10,
            right: 10,
            bottom: 10,
            left: 10
        };
    }

    /**
     * Starts the bottle throw.
     *
     * @returns {void}
     */
    throw() {
        this.speedY = -8;
        this.acceleration = 0.5;

        this.applyGravity();
        this.startThrowAnimation();
        this.startThrowMovement();
    }

    /**
     * Checks whether the bottle is above the ground.
     *
     * @returns {boolean}
     */
    isAboveGround() {
        return this.y < this.groundY;
    }

    /**
     * Starts the rotation animation.
     *
     * @returns {void}
     */
    startThrowAnimation() {
        this.animationInterval = this.trackInterval(() => {
            if (this.world && this.world.isPaused) {
                return;
            }

            if (!this.hasSplashed) {
                this.playAnimation(this.IMAGE_BOTTLE_THROW);
            }
        }, 100);
    }

    /**
     * Moves the bottle horizontally.
     *
     * @returns {void}
     */
    startThrowMovement() {
        this.throwInterval = this.trackInterval(() => {
            if (this.world && this.world.isPaused) {
                return;
            }

            if (this.hasSplashed) {
                return;
            }

            this.x += 10 * this.direction;

            if (!this.isAboveGround()) {
                this.onImpact();
            }
        }, 1000 / 60);
    }

    /**
     * Handles the bottle impact.
     *
     * @returns {void}
     */
    onImpact() {
        if (this.hasSplashed) {
            return;
        }

        this.y = this.groundY;
        this.speedY = 0;

        clearInterval(this.animationInterval);
        clearInterval(this.throwInterval);

        this.splash();
    }

    /**
     * Plays the splash animation.
     *
     * @returns {void}
     */
    splash() {
        this.hasSplashed = true;
        gameSounds.playBottleSplash();

        let imageIndex = 0;

        const splashInterval = this.trackInterval(() => {
            if (this.world && this.world.isPaused) {
                return;
            }

            const imagePath =
                this.IMAGE_BOTTLE_SPLASH[imageIndex];

            this.img = this.imageCache[imagePath];
            imageIndex++;

            if (
                imageIndex >=
                this.IMAGE_BOTTLE_SPLASH.length
            ) {
                clearInterval(splashInterval);
                this.width = 0;
                this.height = 0;
            }
        }, 100);
    }

    /**
     * Stops all running bottle intervals.
     *
     * @returns {void}
     */
    dispose() {
        if (this.animationInterval) {
            clearInterval(this.animationInterval);
        }

        if (this.throwInterval) {
            clearInterval(this.throwInterval);
        }

        super.dispose();
    }
}