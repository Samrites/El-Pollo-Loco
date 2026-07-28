Object.assign(Character.prototype, {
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
        if (this.playPriorityAnimation()) return;
        if (this.isWalking()) {
            this.resetIdleTimer();
            this.playState("walking", this.IMAGES_WALKING);
            return;
        }
        this.playIdleAnimation();
    },

    /**
     * Plays an animation with priority over walking and idling.
     *
     * @returns {boolean}
     */
    playPriorityAnimation() {
        if (this.isDead()) return this.playAnimationAndStop("dead");
        if (this.isHurt()) return this.playAnimationAndStop("hurt", this.IMAGES_HURT);
        if (this.isAboveGround()) return this.playAnimationAndStop("jump", this.IMAGES_JUMPING);
        return false;
    },

    /**
     * Plays a priority animation and stops further state checks.
     *
     * @param {string} state Animation state.
     * @param {string[]} [images] Animation image paths.
     * @returns {boolean}
     */
    playAnimationAndStop(state, images) {
        if (state === "dead") this.playDeadAnimationOnce();
        else this.playState(state, images);
        return true;
    },

    /**
     * Plays either the normal or long-idle animation.
     *
     * @returns {void}
     */
    playIdleAnimation() {
        if (this.isLongIdle()) {
            gameSounds.playSnore?.();
            this.playState("longIdle", this.IMAGES_LONG_IDLE);
            return;
        }
        gameSounds.stopSnore?.();
        this.playState("idle", this.IMAGES_IDLE);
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
     * Checks whether the character has been idle for fifteen seconds.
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
        if (this.deadAnimationFinished) return;
        this.prepareDeadAnimation();
        const lastIndex = this.IMAGES_DEAD.length - 1;
        if (this.currentImage > lastIndex) {
            this.finishDeadAnimation(lastIndex);
            return;
        }
        this.img = this.imageCache[this.IMAGES_DEAD[this.currentImage]];
        this.currentImage++;
    },

    /**
     * Initializes the death animation state.
     *
     * @returns {void}
     */
    prepareDeadAnimation() {
        if (this.animationState === "dead") return;
        this.animationState = "dead";
        this.currentImage = 0;
    },

    /**
     * Keeps the final death frame visible.
     *
     * @param {number} lastIndex Index of the final death image.
     * @returns {void}
     */
    finishDeadAnimation(lastIndex) {
        this.img = this.imageCache[this.IMAGES_DEAD[lastIndex]];
        this.deadAnimationFinished = true;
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
