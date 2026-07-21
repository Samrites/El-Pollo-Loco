class Endboss extends MovableObject {
    width = 300;
    height = 400;
    x = 5650;
    y = 55;
    speed = 3;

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
        top: 60,
        right: 50,
        bottom: 20,
        left: 50
    };

    /**
     * Erstellt den Endboss und lädt alle Bilder.
     */
    constructor() {
        super();

        this.loadBossImages();
        this.loadImage(this.IMAGES_ALERT[0]);
        this.animate();
    }

    /**
     * Lädt alle Animationsbilder des Endbosses.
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
            if (this.canUpdateBoss()) {
                this.updateBoss();
            }
        }, 1000 / 60);
    }

    /**
     * Prüft, ob der Boss aktualisiert werden darf.
     *
     * @returns {boolean}
     */
    canUpdateBoss() {
        if (!this.world || this.isDead) {
            return false;
        }

        if (this.world.gameEnded) {
            return false;
        }

        this.checkActivation();
        return this.isActivated;
    }

    /**
     * Aktiviert den Boss, wenn Pepe nahe genug ist.
     *
     * @returns {void}
     */
    checkActivation() {
        if (this.isActivated) {
            return;
        }

        const activationPoint =
            this.x - 700;

        if (
            this.world.character.x >=
            activationPoint
        ) {
            this.activateBoss();
        }
    }

    /**
     * Startet die Alarmphase des Bosses.
     *
     * @returns {void}
     */
    activateBoss() {
        this.isActivated = true;
        this.phase = 'alert';
        this.currentImage = 0;

        this.startTimeout(() => {
            if (!this.isDead) {
                this.phase = 'walking';
                this.currentImage = 0;
            }
        }, 900);
    }

    /**
     * Aktualisiert Bewegung und Angriffsphase.
     *
     * @returns {void}
     */
    updateBoss() {
        if (
            this.phase === 'alert' ||
            this.isHurt
        ) {
            return;
        }

        this.updateMoveDirection();
        this.updateAttackPhase();
        this.moveTowardsCharacter();
    }

    /**
     * Bestimmt die Richtung zur Spielfigur.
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
            return;
        }

        this.moveDirection = 1;
        this.otherDirection = true;
    }

    /**
     * Wechselt abhängig vom Abstand zwischen Laufen und Angriff.
     *
     * @returns {void}
     */
    updateAttackPhase() {
        const distance =
            this.getCharacterDistance();

        const nextPhase =
            distance < 250
                ? 'attack'
                : 'walking';

        if (this.phase !== nextPhase) {
            this.phase = nextPhase;
            this.currentImage = 0;
        }
    }

    /**
     * Gibt den horizontalen Abstand zu Pepe zurück.
     *
     * @returns {number}
     */
    getCharacterDistance() {
        const characterCenter =
            this.world.character.x +
            this.world.character.width / 2;

        const bossCenter =
            this.x + this.width / 2;

        return Math.abs(
            characterCenter - bossCenter
        );
    }

    /**
     * Bewegt den Boss in Richtung Pepe.
     *
     * Der Boss bewegt sich beim Angriff langsamer weiter,
     * damit er nicht plötzlich vollständig stehen bleibt.
     *
     * @returns {void}
     */
    moveTowardsCharacter() {
        const movementSpeed =
            this.getCurrentSpeed();

        this.x +=
            movementSpeed *
            this.moveDirection;

        this.keepInsideBoundaries();
    }

    /**
     * Berechnet die aktuelle Geschwindigkeit.
     *
     * Bei wenig Energie wird der Boss schneller.
     *
     * @returns {number}
     */
    getCurrentSpeed() {
        let currentSpeed = this.speed;

        if (this.energy <= 3) {
            currentSpeed += 1;
        }

        if (this.phase === 'attack') {
            currentSpeed *= 0.55;
        }

        return currentSpeed;
    }

    /**
     * Verhindert, dass der Boss seinen Bereich verlässt.
     *
     * @returns {void}
     */
    keepInsideBoundaries() {
        this.x = Math.max(
            this.leftBoundary,
            Math.min(
                this.rightBoundary,
                this.x
            )
        );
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
        }, 140);
    }

    /**
     * Prüft, ob eine Bossanimation laufen darf.
     *
     * @returns {boolean}
     */
    canPlayAnimation() {
        return (
            !this.world ||
            !this.world.stopDrawing
        );
    }

    /**
     * Spielt die passende Bossanimation.
     *
     * @returns {void}
     */
    playCurrentAnimation() {
        if (this.isDead) {
            this.playDeadAnimationOnce();
            return;
        }

        if (this.isHurt) {
            this.playAnimation(
                this.IMAGES_HURT
            );
            return;
        }

        if (
            !this.isActivated ||
            this.phase === 'alert'
        ) {
            this.playAnimation(
                this.IMAGES_ALERT
            );
            return;
        }

        if (this.phase === 'attack') {
            this.playAnimation(
                this.IMAGES_ATTACK
            );
            return;
        }

        this.playAnimation(
            this.IMAGES_WALKING
        );
    }

    /**
     * Verarbeitet einen gültigen Flaschentreffer.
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
            if (!this.isDead) {
                this.isHurt = false;
                this.currentImage = 0;
            }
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
        this.speed = 0;
        this.currentImage = 0;
        this.deadFrameIndex = 0;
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

        this.showCurrentDeadFrame();
        this.advanceDeadAnimation();
    }

    /**
     * Zeigt das aktuelle Todesbild.
     *
     * @returns {void}
     */
    showCurrentDeadFrame() {
        const imagePath =
            this.IMAGES_DEAD[
                this.deadFrameIndex
            ];

        const image =
            this.imageCache[imagePath];

        if (image) {
            this.img = image;
        }
    }

    /**
     * Wechselt zum nächsten Todesbild.
     *
     * @returns {void}
     */
    advanceDeadAnimation() {
        const lastFrame =
            this.IMAGES_DEAD.length - 1;

        if (
            this.deadFrameIndex <
            lastFrame
        ) {
            this.deadFrameIndex++;
            return;
        }

        this.deadAnimationFinished = true;
    }

    /**
     * Stoppt Bewegung, Intervalle und Timeouts.
     *
     * @returns {void}
     */
    stop() {
        this.speed = 0;
        super.stop();
    }
}