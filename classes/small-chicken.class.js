class SmallChicken extends MovableObject {
    y = 360;
    width = 60;
    height = 60;
    speed = 1.5;

    isDead = false;
    removalReady = false;

    offset = {
        top: 8,
        right: 8,
        bottom: 4,
        left: 8
    };

    IMAGES_WALKING = [
        'img/3_enemies_chicken/chicken_small/1_walk/1_w.png',
        'img/3_enemies_chicken/chicken_small/1_walk/2_w.png',
        'img/3_enemies_chicken/chicken_small/1_walk/3_w.png'
    ];

    IMAGE_DEAD =
        'img/3_enemies_chicken/chicken_small/2_dead/dead.png';

    /**
     * Erstellt ein kleines Huhn.
     *
     * @param {number} x
     */
    constructor(x = 1100) {
        super();

        this.x = x;
        this.loadChickenImages();
        this.animate();
    }

    /**
     * Lädt die Bilder des kleinen Huhns.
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
        }, 160);
    }

    /**
     * Prüft, ob sich das kleine Huhn bewegen darf.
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
     * Lässt das kleine Huhn sterben.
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
     * Markiert das kleine Huhn später zum Entfernen.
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
     * Stoppt das kleine Huhn vollständig.
     *
     * @returns {void}
     */
    stop() {
        this.speed = 0;
        super.stop();
    }
}