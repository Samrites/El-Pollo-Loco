class Chicken extends MovableObject {
    y = 350;
    height = 80;
    width = 80;
    dead = false;

    offset = {
        top: 10,
        right: 10,
        bottom: 5,
        left: 10
    };

    IMAGES_WALKING = [
        "img/3_enemies_chicken/chicken_normal/1_walk/1_w.png",
        "img/3_enemies_chicken/chicken_normal/1_walk/2_w.png",
        "img/3_enemies_chicken/chicken_normal/1_walk/3_w.png"
    ];

    IMAGES_DEAD = [
        "img/3_enemies_chicken/chicken_normal/2_dead/dead.png"
    ];

    /**
     * Creates a normal chicken.
     */
    constructor() {
        super();

        this.loadImage(this.IMAGES_WALKING[0]);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_DEAD);

        this.x = 400 + Math.random() * 4700;
        this.speed = 0.15 + Math.random() * 0.5;

        this.animate();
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
     * Starts the chicken movement interval.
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
     * Checks whether the chicken may move.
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
     * Starts the chicken animation interval.
     *
     * @returns {void}
     */
    startAnimationInterval() {
        this.startInterval(() => {
            if (
                this.world &&
                this.world.isPaused
            ) {
                return;
            }

            if (this.dead) {
                this.playAnimation(
                    this.IMAGES_DEAD
                );
                return;
            }

            this.playAnimation(
                this.IMAGES_WALKING
            );
        }, 200);
    }

    /**
     * Defeats the chicken.
     *
     * @returns {void}
     */
    die() {
        if (this.dead) {
            return;
        }

        this.dead = true;
        this.currentImage = 0;

        this.startTimeout(() => {
            this.width = 0;
            this.height = 0;
        }, 1000);
    }
}