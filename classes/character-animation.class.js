Object.assign(Character.prototype, {
    startAnimationInterval() {
        this.startInterval(() => {
            if (this.canAnimate()) {
                this.playCurrentAnimation();
            }
        }, 100);
    },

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
    },

    /**
     * Selects the correct character animation.
     *
     * @returns {void}
     */
    playCurrentAnimation() {
        if (this.isDead()) {this.playDeadAnimationOnce();return;}
        if (this.isHurt()) {this.playState("hurt",this.IMAGES_HURT);return;}
        if (this.isAboveGround()) {this.playState("jump",this.IMAGES_JUMPING);return;}
        if (this.isWalking()) {this.resetIdleTimer();this.playState("walking",this.IMAGES_WALKING);return;}
        if (this.isLongIdle()) {gameSounds.playSnore?.();this.playState("longIdle",this.IMAGES_LONG_IDLE);return;}
        gameSounds.stopSnore?.();
        this.playState("idle",this.IMAGES_IDLE);
    },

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
    },

    /**
     * Checks whether the character has been idle for five seconds.
     *
     * @returns {boolean}
     */
    isLongIdle() {
        return Date.now() - this.idleStartTime >= 15000;
    },

    /**
     * Resets the idle timer.
     *
     * @returns {void}
     */
    resetIdleTimer() {
        this.idleStartTime = Date.now();
        gameSounds.stopSnore?.();
    },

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
    },

    /**
     * Plays the death animation only once.
     *
     * @returns {void}
     */
    playDeadAnimationOnce() {
        if (this.deadAnimationFinished) {return;}
        if (this.animationState !== "dead") {this.animationState = "dead";this.currentImage = 0;}
        const lastIndex = this.IMAGES_DEAD.length - 1;
        if (this.currentImage > lastIndex) {this.img = this.imageCache[this.IMAGES_DEAD[lastIndex]];this.deadAnimationFinished = true;return;}
        const currentPath = this.IMAGES_DEAD[this.currentImage];
        this.img = this.imageCache[currentPath];
        this.currentImage++;
    },

    /**
     * Reduces the character energy and plays the hurt sound.
     *
     * @returns {void}
     */
    hit() {
        const previousEnergy = this.energy;

        MovableObject.prototype.hit.call(this);

        if (this.energy < previousEnergy) {
            this.resetIdleTimer();
            this.playHurtSound();
        }
    },

    /**
     * Plays the hurt sound when available.
     *
     * @returns {void}
     */
    playHurtSound() {
        if (typeof gameSounds === "undefined") {
            return;
        }

        gameSounds.playCharacterHurt?.();
    }
});
