class Character extends MovableObject {
    height = 280;
    width = 150;
    groundY = 155;
    y = 155;
    x = 100;
    speed = 6;

    idleStartTime = Date.now();
    animationState = 'idle';
    deadAnimationFinished = false;

    offset = {
        top: 90,
        right: 35,
        bottom: 15,
        left: 35
    };

    IMAGES_IDLE = [
        'img/2_character_pepe/1_idle/idle/I-1.png',
        'img/2_character_pepe/1_idle/idle/I-2.png',
        'img/2_character_pepe/1_idle/idle/I-3.png',
        'img/2_character_pepe/1_idle/idle/I-4.png',
        'img/2_character_pepe/1_idle/idle/I-5.png',
        'img/2_character_pepe/1_idle/idle/I-6.png',
        'img/2_character_pepe/1_idle/idle/I-7.png',
        'img/2_character_pepe/1_idle/idle/I-8.png',
        'img/2_character_pepe/1_idle/idle/I-9.png',
        'img/2_character_pepe/1_idle/idle/I-10.png'
    ];

    IMAGES_WALKING = [
        'img/2_character_pepe/2_walk/W-21.png',
        'img/2_character_pepe/2_walk/W-22.png',
        'img/2_character_pepe/2_walk/W-23.png',
        'img/2_character_pepe/2_walk/W-24.png',
        'img/2_character_pepe/2_walk/W-25.png',
        'img/2_character_pepe/2_walk/W-26.png'
    ];

    IMAGES_JUMPING = [
        'img/2_character_pepe/3_jump/J-31.png',
        'img/2_character_pepe/3_jump/J-32.png',
        'img/2_character_pepe/3_jump/J-33.png',
        'img/2_character_pepe/3_jump/J-34.png',
        'img/2_character_pepe/3_jump/J-35.png',
        'img/2_character_pepe/3_jump/J-36.png',
        'img/2_character_pepe/3_jump/J-37.png',
        'img/2_character_pepe/3_jump/J-38.png',
        'img/2_character_pepe/3_jump/J-39.png'
    ];

    IMAGES_HURT = [
        'img/2_character_pepe/4_hurt/H-41.png',
        'img/2_character_pepe/4_hurt/H-42.png',
        'img/2_character_pepe/4_hurt/H-43.png'
    ];

    IMAGES_DEAD = [
        'img/2_character_pepe/5_dead/D-51.png',
        'img/2_character_pepe/5_dead/D-52.png',
        'img/2_character_pepe/5_dead/D-53.png',
        'img/2_character_pepe/5_dead/D-54.png',
        'img/2_character_pepe/5_dead/D-55.png',
        'img/2_character_pepe/5_dead/D-56.png',
        'img/2_character_pepe/5_dead/D-57.png'
    ];

    IMAGES_LONG_IDLE = [
        'img/2_character_pepe/1_idle/long_idle/I-11.png',
        'img/2_character_pepe/1_idle/long_idle/I-12.png',
        'img/2_character_pepe/1_idle/long_idle/I-13.png',
        'img/2_character_pepe/1_idle/long_idle/I-14.png',
        'img/2_character_pepe/1_idle/long_idle/I-15.png',
        'img/2_character_pepe/1_idle/long_idle/I-16.png',
        'img/2_character_pepe/1_idle/long_idle/I-17.png',
        'img/2_character_pepe/1_idle/long_idle/I-18.png',
        'img/2_character_pepe/1_idle/long_idle/I-19.png',
        'img/2_character_pepe/1_idle/long_idle/I-20.png'
    ];

    /**
     * Erstellt die Spielfigur und lädt alle Bilder.
     */
    constructor() {
        super();

        this.loadImage(this.IMAGES_IDLE[0]);
        this.loadCharacterImages();
        this.applyGravity();
        this.animate();
    }

    /**
     * Lädt alle Animationsbilder.
     *
     * @returns {void}
     */
    loadCharacterImages() {
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
        this.loadImages(this.IMAGES_LONG_IDLE);
    }

    /**
     * Startet Bewegungs- und Animationsintervalle.
     *
     * @returns {void}
     */
    animate() {
        this.startMovementInterval();
        this.startAnimationInterval();
    }

    /**
     * Startet das Bewegungsintervall.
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
     * Prüft, ob die Spielfigur steuerbar ist.
     *
     * @returns {boolean}
     */
    canMove() {
        return (
            this.world &&
            !this.world.gameEnded &&
            !this.isDead()
        );
    }

    /**
     * Verarbeitet Bewegung und Sprung.
     *
     * @returns {void}
     */
    handleMovement() {
        this.handleMoveRight();
        this.handleMoveLeft();
        this.handleJump();
    }

    /**
     * Bewegt Pepe nach rechts.
     *
     * @returns {void}
     */
    handleMoveRight() {
        if (
            !this.world.keyboard.RIGHT ||
            this.x >= this.world.level_end_x
        ) {
            return;
        }

        this.moveRight();
        this.otherDirection = false;
        this.resetIdleTimer();
    }

    /**
     * Bewegt Pepe nach links.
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

        this.moveLeft();
        this.otherDirection = true;
        this.resetIdleTimer();
    }

    /**
     * Verarbeitet die Sprungsteuerung.
     *
     * @returns {void}
     */
    handleJump() {
        const jumpPressed =
            this.world.keyboard.SPACE ||
            this.world.keyboard.UP;

        if (jumpPressed && !this.isAboveGround()) {
            this.jump();
            this.resetIdleTimer();
        }
    }

    /**
     * Lässt die Spielfigur springen.
     *
     * @returns {void}
     */
    jump() {
        this.speedY = -24;
    }

    /**
     * Startet das Animationsintervall.
     *
     * @returns {void}
     */
    startAnimationInterval() {
        this.startInterval(() => {
            if (this.world && !this.world.stopDrawing) {
                this.playCurrentAnimation();
            }
        }, 100);
    }

    /**
     * Wählt die passende Animation aus.
     *
     * @returns {void}
     */
    playCurrentAnimation() {
        if (this.isDead()) {
            this.playDeadAnimationOnce();
        } else if (this.isHurt()) {
            this.playState('hurt', this.IMAGES_HURT);
        } else if (this.isAboveGround()) {
            this.playState('jump', this.IMAGES_JUMPING);
        } else if (this.isWalking()) {
            this.playWalkingAnimation();
        } else if (this.isLongIdle()) {
            this.playState('longIdle', this.IMAGES_LONG_IDLE);
        } else {
            this.playState('idle', this.IMAGES_IDLE);
        }
    }

    /**
     * Prüft, ob Pepe läuft.
     *
     * @returns {boolean}
     */
    isWalking() {
        if (!this.world || !this.world.keyboard) {
            return false;
        }

        return (
            this.world.keyboard.RIGHT ||
            this.world.keyboard.LEFT
        );
    }

    /**
     * Spielt die Laufanimation.
     *
     * @returns {void}
     */
    playWalkingAnimation() {
        this.resetIdleTimer();
        this.playState(
            'walking',
            this.IMAGES_WALKING
        );
    }

    /**
     * Prüft, ob die lange Idle-Animation laufen soll.
     *
     * @returns {boolean}
     */
    isLongIdle() {
        return Date.now() - this.idleStartTime >= 5000;
    }

    /**
     * Setzt den Idle-Zeitpunkt zurück.
     *
     * @returns {void}
     */
    resetIdleTimer() {
        this.idleStartTime = Date.now();
    }

    /**
     * Wechselt den Animationszustand.
     *
     * @param {string} state
     * @param {string[]} images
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
     * Spielt die Todesanimation genau einmal ab.
     *
     * @returns {void}
     */
    playDeadAnimationOnce() {
        if (this.deadAnimationFinished) {
            return;
        }

        this.prepareDeadAnimation();
        this.showNextDeadImage();
    }

    /**
     * Bereitet die Todesanimation vor.
     *
     * @returns {void}
     */
    prepareDeadAnimation() {
        if (this.animationState === 'dead') {
            return;
        }

        this.animationState = 'dead';
        this.currentImage = 0;
    }

    /**
     * Zeigt das nächste Bild der Todesanimation.
     *
     * @returns {void}
     */
    showNextDeadImage() {
        const lastIndex =
            this.IMAGES_DEAD.length - 1;

        if (this.currentImage >= lastIndex) {
            this.img =
                this.imageCache[
                    this.IMAGES_DEAD[lastIndex]
                ];

            this.deadAnimationFinished = true;
            return;
        }

        this.img =
            this.imageCache[
                this.IMAGES_DEAD[this.currentImage]
            ];

        this.currentImage++;
    }

    /**
     * Stoppt alle Intervalle der Spielfigur.
     *
     * @returns {void}
     */
    stop() {
        super.stop();
    }
}