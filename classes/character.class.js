class Character extends MovableObject {
    height = 280;
    width = 150;
    groundY = 155;
    y = 155;
    x = 100;
    speed = 6;

    idleStartTime = Date.now();
    animationState = "idle";
    deadAnimationFinished = false;

    offset = {
        top: 90,
        right: 35,
        bottom: 15,
        left: 35
    };

    IMAGES_IDLE = [
        "img/2_character_pepe/1_idle/idle/I-1.png",
        "img/2_character_pepe/1_idle/idle/I-2.png",
        "img/2_character_pepe/1_idle/idle/I-3.png",
        "img/2_character_pepe/1_idle/idle/I-4.png",
        "img/2_character_pepe/1_idle/idle/I-5.png",
        "img/2_character_pepe/1_idle/idle/I-6.png",
        "img/2_character_pepe/1_idle/idle/I-7.png",
        "img/2_character_pepe/1_idle/idle/I-8.png",
        "img/2_character_pepe/1_idle/idle/I-9.png",
        "img/2_character_pepe/1_idle/idle/I-10.png"
    ];

    IMAGES_LONG_IDLE = [
        "img/2_character_pepe/1_idle/long_idle/I-11.png",
        "img/2_character_pepe/1_idle/long_idle/I-12.png",
        "img/2_character_pepe/1_idle/long_idle/I-13.png",
        "img/2_character_pepe/1_idle/long_idle/I-14.png",
        "img/2_character_pepe/1_idle/long_idle/I-15.png",
        "img/2_character_pepe/1_idle/long_idle/I-16.png",
        "img/2_character_pepe/1_idle/long_idle/I-17.png",
        "img/2_character_pepe/1_idle/long_idle/I-18.png",
        "img/2_character_pepe/1_idle/long_idle/I-19.png",
        "img/2_character_pepe/1_idle/long_idle/I-20.png"
    ];

    IMAGES_WALKING = [
        "img/2_character_pepe/2_walk/W-21.png",
        "img/2_character_pepe/2_walk/W-22.png",
        "img/2_character_pepe/2_walk/W-23.png",
        "img/2_character_pepe/2_walk/W-24.png",
        "img/2_character_pepe/2_walk/W-25.png",
        "img/2_character_pepe/2_walk/W-26.png"
    ];

    IMAGES_JUMPING = [
        "img/2_character_pepe/3_jump/J-31.png",
        "img/2_character_pepe/3_jump/J-32.png",
        "img/2_character_pepe/3_jump/J-33.png",
        "img/2_character_pepe/3_jump/J-34.png",
        "img/2_character_pepe/3_jump/J-35.png",
        "img/2_character_pepe/3_jump/J-36.png",
        "img/2_character_pepe/3_jump/J-37.png",
        "img/2_character_pepe/3_jump/J-38.png",
        "img/2_character_pepe/3_jump/J-39.png"
    ];

    IMAGES_HURT = [
        "img/2_character_pepe/4_hurt/H-41.png",
        "img/2_character_pepe/4_hurt/H-42.png",
        "img/2_character_pepe/4_hurt/H-43.png"
    ];

    IMAGES_DEAD = [
        "img/2_character_pepe/5_dead/D-51.png",
        "img/2_character_pepe/5_dead/D-52.png",
        "img/2_character_pepe/5_dead/D-53.png",
        "img/2_character_pepe/5_dead/D-54.png",
        "img/2_character_pepe/5_dead/D-55.png",
        "img/2_character_pepe/5_dead/D-56.png",
        "img/2_character_pepe/5_dead/D-57.png"
    ];

    /**
     * Creates the playable character.
     */
    constructor() {
        super();
        this.loadCharacterImages();
        this.loadImage(this.IMAGES_IDLE[0]);
        this.applyGravity();
        this.animate();
    }

    /**
     * Loads all character animation images.
     *
     * @returns {void}
     */
    loadCharacterImages() {
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_LONG_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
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
     * Starts the character movement interval.
     *
     * @returns {void}
     */
    startMovementInterval() {
        this.startInterval(() => {
            if (this.canMove()) {
                this.handleMovement();
            }
        }, 1000 / 60);
    }

    /**
     * Checks whether the character may currently move.
     *
     * @returns {boolean}
     */
    canMove() {
        return Boolean(
            this.world &&
            this.world.gameStarted &&
            !this.world.gameEnded &&
            !this.world.isPaused &&
            !this.isDead()
        );
    }

    /**
     * Handles all character movement.
     *
     * @returns {void}
     */
    handleMovement() {
        this.handleMoveRight();
        this.handleMoveLeft();
        this.handleJump();
    }

    /**
     * Moves the character to the right.
     *
     * @returns {void}
     */
    handleMoveRight() {
        if (
            !this.world.keyboard.RIGHT ||
            this.x >= this.getMaximumX()
        ) {
            return;
        }

        this.otherDirection = false;
        this.moveRight();
        this.keepInsideLevel();
        this.resetIdleTimer();
    }

    /**
     * Moves the character to the left.
     *
     * @returns {void}
     */
    handleMoveLeft() {
        if (
            !this.world.keyboard.LEFT ||
            this.x <= 0
        ) {
            return;
        }

        this.otherDirection = true;
        this.moveLeft();
        this.keepInsideLevel();
        this.resetIdleTimer();
    }

    /**
     * Returns the maximum horizontal character position.
     *
     * @returns {number}
     */
    getMaximumX() {
        if (
            !this.world ||
            !this.world.level ||
            typeof this.world.level.level_end_x !== "number"
        ) {
            return 0;
        }

        return Math.max(
            0,
            this.world.level.level_end_x - this.width
        );
    }

    /**
     * Keeps the character inside the level boundaries.
     *
     * @returns {void}
     */
    keepInsideLevel() {
        this.x = Math.max(
            0,
            Math.min(this.getMaximumX(), this.x)
        );
    }

    /**
     * Starts a jump when the jump key is pressed.
     *
     * @returns {void}
     */
    handleJump() {
        if (
            !this.isJumpPressed() ||
            this.isAboveGround()
        ) {
            return;
        }

        this.jump();
        this.resetIdleTimer();
    }

    /**
     * Checks whether a jump key is pressed.
     *
     * @returns {boolean}
     */
    isJumpPressed() {
        return Boolean(
            this.world.keyboard.SPACE ||
            this.world.keyboard.UP
        );
    }

    /**
     * Makes the character jump and plays the jump sound.
     *
     * @returns {void}
     */
    jump() {
        this.speedY = -24;

        if (
            typeof gameSounds !== "undefined" &&
            typeof gameSounds.playJump === "function"
        ) {
            gameSounds.playJump();
        }
    }

    /**
     * Starts the character animation interval.
     *
     * @returns {void}
     */
    startAnimationInterval() {
        this.startInterval(() => {
            if (this.canAnimate()) {
                this.playCurrentAnimation();
            }
        }, 100);
    }

    /**
     * Checks whether the character animation may run.
     *
     * @returns {boolean}
     */
    canAnimate() {
        return Boolean(
            this.world &&
            !this.world.stopDrawing &&
            !this.world.isPaused
        );
    }

    /**
     * Selects the correct character animation.
     *
     * @returns {void}
     */
    playCurrentAnimation() {
        if (this.isDead()) {
            this.playDeadAnimationOnce();
            return;
        }

        if (this.isHurt()) {
            this.playState("hurt", this.IMAGES_HURT);
            return;
        }

        if (this.isAboveGround()) {
            this.playState("jump", this.IMAGES_JUMPING);
            return;
        }

        if (this.isWalking()) {
            this.resetIdleTimer();
            this.playState("walking", this.IMAGES_WALKING);
            return;
        }

        if (this.isLongIdle()) {
            this.playState("longIdle", this.IMAGES_LONG_IDLE);
            return;
        }

        this.playState("idle", this.IMAGES_IDLE);
    }

    /**
     * Checks whether the character is walking.
     *
     * @returns {boolean}
     */
    isWalking() {
        if (
            !this.world ||
            !this.world.keyboard
        ) {
            return false;
        }

        return Boolean(
            this.world.keyboard.RIGHT ||
            this.world.keyboard.LEFT
        );
    }

    /**
     * Checks whether the character has been idle for five seconds.
     *
     * @returns {boolean}
     */
    isLongIdle() {
        return Date.now() - this.idleStartTime >= 5000;
    }

    /**
     * Resets the idle timer.
     *
     * @returns {void}
     */
    resetIdleTimer() {
        this.idleStartTime = Date.now();
    }

    /**
     * Plays an animation state.
     *
     * @param {string} state Animation state name.
     * @param {string[]} images Animation image paths.
     * @returns {void}
     */
    playState(state, images) {
        if (this.animationState !== state) {
            this.animationState = state;
            this.currentImage = 0;
        }

        this.playAnimation(images);
    }

    /**
     * Plays the death animation only once.
     *
     * @returns {void}
     */
    playDeadAnimationOnce() {
        if (this.deadAnimationFinished) {
            return;
        }

        if (this.animationState !== "dead") {
            this.animationState = "dead";
            this.currentImage = 0;
        }

        const lastIndex = this.IMAGES_DEAD.length - 1;

        if (this.currentImage > lastIndex) {
            this.img =
                this.imageCache[this.IMAGES_DEAD[lastIndex]];

            this.deadAnimationFinished = true;
            return;
        }

        const currentPath =
            this.IMAGES_DEAD[this.currentImage];

        this.img = this.imageCache[currentPath];
        this.currentImage++;
    }

    /**
     * Reduces the character energy and plays the hurt sound.
     *
     * @returns {void}
     */
    hit() {
        const previousEnergy = this.energy;

        super.hit();

        if (
            this.energy < previousEnergy &&
            typeof gameSounds !== "undefined" &&
            typeof gameSounds.playHurt === "function"
        ) {
            gameSounds.playHurt();
        }
    }
}