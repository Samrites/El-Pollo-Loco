class Chicken extends MovableObject {
    y = 330;
    width = 80;
    height = 80;
    speed = 0.5;

    isDead = false;
    removalReady = false;

    offset = {
        top: 10,
        right: 10,
        bottom: 5,
        left: 10
    };

    IMAGES_WALKING = [
        'img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/3_w.png'
    ];

    IMAGE_DEAD =
        'img/3_enemies_chicken/chicken_normal/2_dead/dead.png';

    /**
     * Erstellt ein normales Huhn.
     */
    constructor() {
        super();

        this.setRandomPosition();
        this.setRandomSpeed();
        this.loadChickenImages();
        this.animate();
    }

    /**
     * Setzt eine zufällige Startposition.
     *
     * @returns {void}
     */
    setRandomPosition() {
        this.x = 500 + Math.random() * 1500;
    }

    /**
     * Setzt eine zufällige Laufgeschwindigkeit.
     *
     * @returns {void}
     */
    setRandomSpeed() {
        this.speed =
            0.5 + Math.random() * 0.4;
    }

    /**
     * Lädt die Bilder des Huhns.
     *
     * @returns {void}
     */
    loadChickenImages() {
        this.loadImage(
            this.IMAGES_WALKING[0]
        );

        this.loadImages(
            this.IMAGES_WALKING
        );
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
                this.moveLeft();
            }
        }, 1000 / 60);
    }

    /**
     * Startet das Animationsintervall.
     *
     * @returns {void}
     */
    startAnimationInterval() {
        this.startInterval(() => {
            if (!this.isDead) {
                this.playAnimation(
                    this.IMAGES_WALKING
                );
            }
        }, 180);
    }

    /**
     * Prüft, ob sich das Huhn bewegen darf.
     *
     * @returns {boolean}
     */
    canMove() {
        return (
            !this.isDead &&
            (!this.world ||
                !this.world.gameEnded)
        );
    }

    /**
     * Lässt das Huhn sterben.
     *
     * @returns {void}
     */
    die() {
        if (this.isDead) {
            return;
        }

        this.isDead = true;
        this.speed = 0;
        this.loadImage(this.IMAGE_DEAD);
        this.scheduleRemoval();
    }

    /**
     * Markiert das Huhn später zum Entfernen.
     *
     * @returns {void}
     */
    scheduleRemoval() {
        this.startTimeout(() => {
            this.removalReady = true;
            this.stopIntervals();
        }, 800);
    }

    /**
     * Stoppt das Huhn vollständig.
     *
     * @returns {void}
     */
    stop() {
        this.speed = 0;
        super.stop();
    }
}