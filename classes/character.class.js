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
     * Erstellt Pepe und lädt alle Animationsbilder.
     */
    constructor() {
        super();

        this.loadImage(this.IMAGES_IDLE[0]);
        this.loadCharacterImages();
        this.applyGravity();
        this.animate();
    }

    /**
     * Lädt alle Bilder für Pepes Animationen.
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
     * Startet Bewegung und Animation.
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
     * Prüft, ob Pepe gesteuert werden darf.
     *
     * @returns {boolean}
     */
    canMove() {
        return Boolean(
            this.world &&
            !this.world.gameEnded &&
            !this.isDead()
        );
    }

    /**
     * Verarbeitet Laufen und Springen.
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
        if (!this.canMoveRight()) {
            return;
        }

        this.otherDirection = false;
        this.moveRight();
        this.keepInsideLevel();
        this.resetIdleTimer();
    }

    /**
     * Prüft, ob Pepe nach rechts laufen darf.
     *
     * @returns {boolean}
     */
    canMoveRight() {
        return (
            this.world.keyboard.RIGHT &&
            this.x < this.getMaximumX()
        );
    }

    /**
     * Bewegt Pepe nach links.
     *
     * @returns {void}
     */
    handleMoveLeft() {
        if (!this.canMoveLeft()) {
            return;
        }

        this.otherDirection = true;
        this.moveLeft();
        this.keepInsideLevel();
        this.resetIdleTimer();
    }

    /**
     * Prüft, ob Pepe nach links laufen darf.
     *
     * @returns {boolean}
     */
    canMoveLeft() {
        return (
            this.world.keyboard.LEFT &&
            this.x > 0
        );
    }

    /**
     * Gibt die maximale X-Position zurück.
     *
     * @returns {number}
     */
    getMaximumX() {
        return Math.max(
            0,
            this.world.level_end_x -
            this.width
        );
    }

    /**
     * Verhindert, dass Pepe das Level verlässt.
     *
     * @returns {void}
     */
    keepInsideLevel() {
        this.x = Math.max(
            0,
            Math.min(
                this.getMaximumX(),
                this.x
            )
        );
    }

    /**
     * Prüft die Sprungsteuerung.
     *
     * @returns {void}
     */
    handleJump() {
        if (!this.isJumpPressed()) {
            return;
        }

        if (this.isAboveGround()) {
            return;
        }

        this.jump();
        this.resetIdleTimer();
    }

    /**
     * Prüft, ob eine Sprungtaste gedrückt ist.
     *
     * @returns {boolean}
     */
    isJumpPressed() {
        return (
            this.world.keyboard.SPACE ||
            this.world.keyboard.UP
        );
    }

    /**
     * Lässt Pepe springen.
     *
     * Bei dieser Schwerkraft bedeutet ein negativer
     * Wert eine Bewegung nach oben.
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
            if (this.canPlayAnimation()) {
                this.playCurrentAnimation();
            }
        }, 100);
    }

    /**
     * Prüft, ob eine Animation abgespielt werden darf.
     *
     * @returns {boolean}
     */
    canPlayAnimation() {
        return Boolean(
            this.world &&
            !this.world.stopDrawing
        );
    }

    /**
     * Wählt die passende Animation aus.
     *
     * @returns {void}
     */
    playCurrentAnimation() {
        if (this.isDead()) {
            this.playDeadAnimationOnce();
            return;
        }

        if (this.isHurt()) {
            this.playState(
                'hurt',
                this.IMAGES_HURT
            );
            return;
        }

        if (this.isAboveGround()) {
            this.playState(
                'jump',
                this.IMAGES_JUMPING
            );
            return;
        }

        if (this.isWalking()) {
            this.playWalkingAnimation();
            return;
        }

        if (this.isLongIdle()) {
            this.playState(
                'longIdle',
                this.IMAGES_LONG_IDLE
            );
            return;
        }

        this.playState(
            'idle',
            this.IMAGES_IDLE
        );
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
     * Prüft, ob Pepe lange genug stillsteht.
     *
     * @returns {boolean}
     */
    isLongIdle() {
        return (
            Date.now() -
            this.idleStartTime >=
            5000
        );
    }

    /**
     * Setzt den Zeitpunkt der letzten Aktivität zurück.
     *
     * @returns {void}
     */
    resetIdleTimer() {
        this.idleStartTime = Date.now();
    }

    /**
     * Wechselt den Animationszustand.
     *
     * @param {string} state Name des Zustands.
     * @param {string[]} images Bilder der Animation.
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
     * Spielt die Todesanimation genau einmal.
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

        if (this.currentImage > lastIndex) {
            this.showLastDeadImage(lastIndex);
            return;
        }

        this.img =
            this.imageCache[
                this.IMAGES_DEAD[
                    this.currentImage
                ]
            ];

        this.currentImage++;
    }

    /**
     * Zeigt dauerhaft das letzte Todesbild.
     *
     * @param {number} lastIndex
     * @returns {void}
     */
    showLastDeadImage(lastIndex) {
        this.img =
            this.imageCache[
                this.IMAGES_DEAD[lastIndex]
            ];

        this.deadAnimationFinished = true;
    }

    /**
     * Stoppt alle Intervalle und Timeouts.
     *
     * @returns {void}
     */
    stop() {
        super.stop();
    }
}