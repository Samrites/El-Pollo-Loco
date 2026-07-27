class SmallChicken extends MovableObject {
    y = 370;
    width = 60;
    height = 60;
    speed = 1;

    dead = false;
    removalReady = false;

    offset = {
        top: 10,
        right: 10,
        bottom: 5,
        left: 10
    };

    IMAGES_WALKING = [
        "img/3_enemies_chicken/chicken_small/1_walk/1_w.png",
        "img/3_enemies_chicken/chicken_small/1_walk/2_w.png",
        "img/3_enemies_chicken/chicken_small/1_walk/3_w.png"
    ];

    IMAGE_DEAD =
        "img/3_enemies_chicken/chicken_small/2_dead/dead.png";

    /**
     * Creates a small chicken.
     *
     * @param {number} x Horizontal start position.
     */
    constructor(x = 1100) {
        super();

        this.x = x;
        this.setRandomSpeed();
        this.loadChickenImages();
        this.animate();
    }

    /**
     * Sets a slightly randomized movement speed.
     *
     * @returns {void}
     */
    setRandomSpeed() {
        this.speed = 0.9 + Math.random() * 0.35;
    }

    /**
     * Loads all walking and death images.
     *
     * @returns {void}
     */
    loadChickenImages() {
        this.loadImage(this.IMAGES_WALKING[0]);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages([this.IMAGE_DEAD]);
    }

    /**
     * Starts movement and animation intervals.
     *
     * @returns {void}
     */
    animate() {
        this.startMovementInterval();
        this.startAnimationInterval();
    }

    /**
     * Starts movement to the left.
     *
     * @returns {void}
     */
    startMovementInterval() {
        this.startInterval(() => {
            if (this.canMove()) {
                this.moveLeft();
            }
        }, 1000 / 60);
    }

    /**
     * Starts the walking animation.
     *
     * @returns {void}
     */
    startAnimationInterval() {
        this.startInterval(() => {
            if (this.canAnimate()) {
                this.playAnimation(this.IMAGES_WALKING);
            }
        }, 160);
    }

    /**
     * Checks whether the small chicken may move.
     *
     * @returns {boolean}
     */
    canMove() {
        return Boolean(
            !this.dead &&
            this.world &&
            this.world.gameStarted &&
            !this.world.gameEnded &&
            !this.world.isPaused
        );
    }

    /**
     * Checks whether the walking animation may run.
     *
     * @returns {boolean}
     */
    canAnimate() {
        return Boolean(
            !this.dead &&
            this.world &&
            !this.world.stopDrawing &&
            !this.world.isPaused
        );
    }

    /**
     * Defeats the small chicken.
     *
     * @returns {void}
     */
    die() {
        if (this.dead) {
            return;
        }

        this.dead = true;
        this.speed = 0;
        this.showDeadImage();
        this.scheduleRemoval();
    }

    /**
     * Displays the death image.
     *
     * @returns {void}
     */
    showDeadImage() {
        this.img = this.imageCache[this.IMAGE_DEAD];
    }

    /**
     * Removes the chicken after a short delay.
     *
     * @returns {void}
     */
    scheduleRemoval() {
        this.startTimeout(() => {
            this.removalReady = true;
            this.width = 0;
            this.height = 0;
        }, 800);
    }

    /**
     * Stops movement and all active timers.
     *
     * @returns {void}
     */
    stop() {
        this.speed = 0;
        super.stop();
    }
}
