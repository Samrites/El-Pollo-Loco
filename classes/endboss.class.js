class Endboss extends MovableObject {
    width = 300;
    height = 400;
    x = 5650;
    y = 55;
    speed = 2.5;

    energy = 7;
    maxEnergy = 7;

    leftBoundary = 5200;
    rightBoundary = 5850;

    isDead = false;
    isHurt = false;
    isActivated = false;

    phase = 'alert';
    moveDirection = -1;
    deadFrameIndex = 0;
    deadAnimationFinished = false;

    IMAGES_ALERT = [
        'img/4_enemie_boss_chicken/2_alert/G5.png',
        'img/4_enemie_boss_chicken/2_alert/G6.png',
        'img/4_enemie_boss_chicken/2_alert/G7.png',
        'img/4_enemie_boss_chicken/2_alert/G8.png',
        'img/4_enemie_boss_chicken/2_alert/G9.png',
        'img/4_enemie_boss_chicken/2_alert/G10.png',
        'img/4_enemie_boss_chicken/2_alert/G11.png',
        'img/4_enemie_boss_chicken/2_alert/G12.png'
    ];

    IMAGES_WALKING = [
        'img/4_enemie_boss_chicken/1_walk/G1.png',
        'img/4_enemie_boss_chicken/1_walk/G2.png',
        'img/4_enemie_boss_chicken/1_walk/G3.png',
        'img/4_enemie_boss_chicken/1_walk/G4.png'
    ];

    IMAGES_ATTACK = [
        'img/4_enemie_boss_chicken/3_attack/G13.png',
        'img/4_enemie_boss_chicken/3_attack/G14.png',
        'img/4_enemie_boss_chicken/3_attack/G15.png',
        'img/4_enemie_boss_chicken/3_attack/G16.png',
        'img/4_enemie_boss_chicken/3_attack/G17.png',
        'img/4_enemie_boss_chicken/3_attack/G18.png',
        'img/4_enemie_boss_chicken/3_attack/G19.png',
        'img/4_enemie_boss_chicken/3_attack/G20.png'
    ];

    IMAGES_HURT = [
        'img/4_enemie_boss_chicken/4_hurt/G21.png',
        'img/4_enemie_boss_chicken/4_hurt/G22.png',
        'img/4_enemie_boss_chicken/4_hurt/G23.png'
    ];

    IMAGES_DEAD = [
        'img/4_enemie_boss_chicken/5_dead/G24.png',
        'img/4_enemie_boss_chicken/5_dead/G25.png',
        'img/4_enemie_boss_chicken/5_dead/G26.png'
    ];

    offset = {
        top: 55,
        right: 45,
        bottom: 20,
        left: 45
    };

    /**
     * Erstellt den Endboss.
     */
    constructor() {
        super();

        this.loadBossImages();
        this.loadImage(this.IMAGES_ALERT[0]);
        this.animate();
    }

    /**
     * Lädt alle Bilder des Endbosses.
     *
     * @returns {void}
     */
    loadBossImages() {
        this.loadImages(this.IMAGES_ALERT);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_ATTACK);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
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
            if (this.canMoveBoss()) {
                this.updateBossMovement();
            }
        }, 1000 / 60);
    }

    /**
     * Prüft, ob der Endboss bewegt werden darf.
     *
     * @returns {boolean}
     */
    canMoveBoss() {
        if (this.isDead || !this.world) {
            return false;
        }

        if (this.world.gameEnded) {
            return false;
        }

        this.checkActivation();
        return this.isActivated;
    }

    /**
     * Aktiviert den Endboss in der Nähe der Spielfigur.
     *
     * @returns {void}
     */
    checkActivation() {
        if (this.isActivated) {
            return;
        }

        const activationPoint = this.x - 600;

        if (this.world.character.x >= activationPoint) {
            this.activateBoss();
        }
    }

    /**
     * Aktiviert den Endboss.
     *
     * @returns {void}
     */
    activateBoss() {
        this.isActivated = true;
        this.phase = 'alert';

        this.startTimeout(() => {
            if (!this.isDead) {
                this.phase = 'walking';
            }
        }, 900);
    }

    /**
     * Aktualisiert die Bewegung des Endbosses.
     *
     * @returns {void}
     */
    updateBossMovement() {
        if (this.phase === 'alert') {
            return;
        }

        this.updateMoveDirection();
        this.moveWithinBoundaries();
        this.updateAttackPhase();
    }

    /**
     * Bestimmt die Laufrichtung zur Spielfigur.
     *
     * @returns {void}
     */
    updateMoveDirection() {
        const characterCenter =
            this.world.character.x +
            this.world.character.width / 2;

        const bossCenter =
            this.x + this.width / 2;

        if (characterCenter < bossCenter) {
            this.moveDirection = -1;
            this.otherDirection = false;
        } else {
            this.moveDirection = 1;
            this.otherDirection = true;
        }
    }

    /**
     * Bewegt den Boss innerhalb seiner Grenzen.
     *
     * @returns {void}
     */
    moveWithinBoundaries() {
        this.x += this.speed * this.moveDirection;

        this.x = Math.max(
            this.leftBoundary,
            Math.min(this.rightBoundary, this.x)
        );
    }

    /**
     * Wechselt abhängig vom Abstand zur Angriffsanimation.
     *
     * @returns {void}
     */
    updateAttackPhase() {
        const distance = Math.abs(
            this.world.character.x - this.x
        );

        this.phase =
            distance < 260 ? 'attack' : 'walking';
    }

    /**
     * Startet das Animationsintervall.
     *
     * @returns {void}
     */
    startAnimationInterval() {
        this.startInterval(() => {
            if (!this.world || !this.world.stopDrawing) {
                this.playCurrentAnimation();
            }
        }, 150);
    }

    /**
     * Spielt die passende Animation ab.
     *
     * @returns {void}
     */
    playCurrentAnimation() {
        if (this.isDead) {
            this.playDeadAnimationOnce();
            return;
        }

        if (this.isHurt) {
            this.playAnimation(this.IMAGES_HURT);
            return;
        }

        if (!this.isActivated || this.phase === 'alert') {
            this.playAnimation(this.IMAGES_ALERT);
            return;
        }

        if (this.phase === 'attack') {
            this.playAnimation(this.IMAGES_ATTACK);
            return;
        }

        this.playAnimation(this.IMAGES_WALKING);
    }

    /**
     * Verarbeitet einen Flaschentreffer.
     *
     * @returns {void}
     */
    hit() {
        if (this.isDead || this.isHurt) {
            return;
        }

        this.energy--;

        if (this.energy <= 0) {
            this.energy = 0;
            this.die();
            return;
        }

        this.startHurtState();
    }

    /**
     * Startet den Verletzungszustand.
     *
     * @returns {void}
     */
    startHurtState() {
        this.isHurt = true;
        this.currentImage = 0;

        this.startTimeout(() => {
            this.isHurt = false;
        }, 400);
    }

    /**
     * Startet den Todeszustand.
     *
     * @returns {void}
     */
    die() {
        this.isDead = true;
        this.isHurt = false;
        this.phase = 'dead';
        this.currentImage = 0;
        this.deadFrameIndex = 0;
    }

    /**
     * Spielt die Todesanimation einmal ab.
     *
     * @returns {void}
     */
    playDeadAnimationOnce() {
        if (this.deadAnimationFinished) {
            return;
        }

        const path =
            this.IMAGES_DEAD[this.deadFrameIndex];

        const image = this.imageCache[path];

        if (image) {
            this.img = image;
        }

        this.advanceDeadAnimation();
    }

    /**
     * Wechselt zum nächsten Todesbild.
     *
     * @returns {void}
     */
    advanceDeadAnimation() {
        const lastFrame =
            this.IMAGES_DEAD.length - 1;

        if (this.deadFrameIndex < lastFrame) {
            this.deadFrameIndex++;
            return;
        }

        this.deadAnimationFinished = true;
    }

    /**
     * Stoppt den Endboss vollständig.
     *
     * @returns {void}
     */
    stop() {
        this.speed = 0;
        super.stop();
    }
}