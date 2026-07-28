class Endboss extends MovableObject {
    height = 400;
    width = 300;
    x = 5650;
    y = 55;

    energy = 100;
    maxEnergy = 100;

    phase = "alert";
    hurtActive = false;
    activated = false;
    deadAnimationFinished = false;

    moveDirection = -1;
    leftBoundary = 3000;
    rightBoundary = 5700;
    speed = 4.4;
    collisionDamage = 35;

    offset = {
        top: 70,
        right: 40,
        bottom: 20,
        left: 40
    };

    IMAGES_WALKING = [
        "img/4_enemie_boss_chicken/1_walk/G1.png",
        "img/4_enemie_boss_chicken/1_walk/G2.png",
        "img/4_enemie_boss_chicken/1_walk/G3.png",
        "img/4_enemie_boss_chicken/1_walk/G4.png"
    ];

    IMAGES_ALERT = [
        "img/4_enemie_boss_chicken/2_alert/G5.png",
        "img/4_enemie_boss_chicken/2_alert/G6.png",
        "img/4_enemie_boss_chicken/2_alert/G7.png",
        "img/4_enemie_boss_chicken/2_alert/G8.png",
        "img/4_enemie_boss_chicken/2_alert/G9.png",
        "img/4_enemie_boss_chicken/2_alert/G10.png",
        "img/4_enemie_boss_chicken/2_alert/G11.png",
        "img/4_enemie_boss_chicken/2_alert/G12.png"
    ];

    IMAGES_ATTACK = [
        "img/4_enemie_boss_chicken/3_attack/G13.png",
        "img/4_enemie_boss_chicken/3_attack/G14.png",
        "img/4_enemie_boss_chicken/3_attack/G15.png",
        "img/4_enemie_boss_chicken/3_attack/G16.png",
        "img/4_enemie_boss_chicken/3_attack/G17.png",
        "img/4_enemie_boss_chicken/3_attack/G18.png",
        "img/4_enemie_boss_chicken/3_attack/G19.png",
        "img/4_enemie_boss_chicken/3_attack/G20.png"
    ];

    IMAGES_HURT = [
        "img/4_enemie_boss_chicken/4_hurt/G21.png",
        "img/4_enemie_boss_chicken/4_hurt/G22.png",
        "img/4_enemie_boss_chicken/4_hurt/G23.png"
    ];

    IMAGES_DEAD = [
        "img/4_enemie_boss_chicken/5_dead/G24.png",
        "img/4_enemie_boss_chicken/5_dead/G25.png",
        "img/4_enemie_boss_chicken/5_dead/G26.png"
    ];

    /**
     * Creates the endboss and loads all animation images.
     *
     * @returns {void}
     */
    constructor() {
        super();

        this.loadImage(this.IMAGES_ALERT[0]);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_ALERT);
        this.loadImages(this.IMAGES_ATTACK);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);

        this.animate();
    }

    /**
     * Starts movement and animation loops.
     *
     * @returns {void}
     */
    animate() {
        this.startMovementInterval();
        this.startAnimationInterval();
    }

    /**
     * Starts the movement loop.
     *
     * @returns {void}
     */
    startMovementInterval() {
        this.startInterval(() => {
            if (!this.canMoveBoss()) {
                return;
            }

            this.updateMovement();
        }, 1000 / 60);
    }

    /**
     * Starts the animation loop.
     *
     * @returns {void}
     */
    startAnimationInterval() {
        this.startInterval(() => {
            this.playCurrentAnimation();
        }, 150);
    }

    /**
     * Checks whether the boss can move.
     *
     * @returns {boolean}
     */
    canMoveBoss() {
        return Boolean(
            this.world &&
            this.world.character &&
            !this.world.gameEnded &&
            !this.world.isPaused &&
            !this.isDead() &&
            !this.hurtActive &&
            this.isTriggered()
        );
    }

    /**
     * Updates the boss movement and attack state.
     *
     * @returns {void}
     */
    updateMovement() {
        const distance = this.getCharacterDistance();
        this.phase = this.isInsideAttackRange(distance) ? "attack" : "walk";
        if (!this.isInsideStopRange(distance)) this.moveTowardsCharacter(distance);
        this.keepInsideBoundaries();
    }

    /**
     * Returns the horizontal distance to the character.
     *
     * @returns {number}
     */
    getCharacterDistance() {
        const character = this.world.character;
        const characterCenter = character.x + character.width / 2;
        const bossCenter = this.x + this.width / 2;
        return characterCenter - bossCenter;
    }

    /**
     * Checks whether the character is inside attack range.
     *
     * @param {number} distance Horizontal distance.
     * @returns {boolean}
     */
    isInsideAttackRange(distance) {
        return Math.abs(distance) < 190;
    }

    /**
     * Checks whether the boss is close enough to stop moving.
     *
     * @param {number} distance Horizontal distance.
     * @returns {boolean}
     */
    isInsideStopRange(distance) {
        return Math.abs(distance) < 12;
    }

    /**
     * Moves the boss towards the character.
     *
     * @param {number} distance Horizontal distance to the character.
     * @returns {void}
     */
    moveTowardsCharacter(distance) {
        if (distance < 0) {
            this.moveDirection = -1;
            this.otherDirection = false;
            this.x -= this.getCurrentSpeed();
            return;
        }

        this.moveDirection = 1;
        this.otherDirection = true;
        this.x += this.getCurrentSpeed();
    }

    /**
     * Returns the current boss speed.
     *
     * @returns {number}
     */
    getCurrentSpeed() {
        if (this.energy <= 45) {
            return this.speed * 1.7;
        }
        if (this.phase === "attack") {
            return this.speed * 1.35;
        }
        return this.speed;
    }

    /**
     * Keeps the boss inside its movement area.
     *
     * @returns {void}
     */
    keepInsideBoundaries() {
        this.x = Math.max(
            this.leftBoundary,
            Math.min(this.rightBoundary, this.x)
        );
    }

    /**
     * Plays the correct animation for the current state.
     *
     * @returns {void}
     */
    playCurrentAnimation() {
        if (this.isDead()) {this.playDeadAnimationOnce();return;}
        if (this.hurtActive) {this.playAnimation(this.IMAGES_HURT);return;}
        if (!this.isTriggered()) {this.phase = "alert";this.playAnimation(this.IMAGES_ALERT);return;}
        if (this.phase === "attack") {this.playAnimation(this.IMAGES_ATTACK);return;}
        this.playAnimation(this.IMAGES_WALKING);
    }

    /**
     * Applies damage to the boss.
     *
     * @returns {void}
     */
    takeHit() {
        if (this.isDead() || this.hurtActive) {return;}
        this.energy = Math.max(0,this.energy - 12);
        this.hurtActive = true;
        this.currentImage = 0;
        this.updateBossStatusBar();
        this.startTimeout(() => {this.hurtActive = false;},400);
    }

    /**
     * Updates the endboss status bar.
     *
     * @returns {void}
     */
    updateBossStatusBar() {
        if (
            !this.world ||
            !this.world.statusBarEndboss ||
            typeof this.world.statusBarEndboss
                .healthEndboss !== "function"
        ) {
            return;
        }

        this.world.statusBarEndboss.healthEndboss(
            this.energy
        );
    }

    /**
     * Plays the death animation only once.
     *
     * @returns {void}
     */
    playDeadAnimationOnce() {
        if (this.deadAnimationFinished) {return;}
        const lastIndex = this.IMAGES_DEAD.length - 1;
        if (this.currentImage > lastIndex) {this.img = this.imageCache[this.IMAGES_DEAD[lastIndex]];this.deadAnimationFinished = true;return;}
        this.img = this.imageCache[this.IMAGES_DEAD[this.currentImage]];
        this.currentImage++;
    }

    /**
     * Checks whether the character is close enough.
     *
     * @returns {boolean}
     */
    isTriggered() {
        if (!this.world?.character) {
            return false;
        }

        if (this.characterReachedTrigger()) {
            this.activated = true;
        }

        return this.activated;
    }

    /**
     * Checks whether Pepe reached the boss area.
     *
     * @returns {boolean}
     */
    characterReachedTrigger() {
        return this.world.character.x > this.x - 700;
    }
}
