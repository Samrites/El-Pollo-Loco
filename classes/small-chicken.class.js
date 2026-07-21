class SmallChicken extends MovableObject {
    y = 370;
    width = 60;
    height = 60;
    speed = 1;

    isDead = false;
    removalReady = false;

    offset = {
        top: 10,
        right: 10,
        bottom: 5,
        left: 10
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
     * @param {number} x Horizontale Startposition.
     */
    constructor(x = 1100) {
        super();

        this.x = x;
        this.setRandomSpeed();
        this.loadChickenImages();
        this.animate();
    }

    /**
     * Setzt eine leicht zufällige Geschwindigkeit.
     *
     * @returns {void}
     */
    setRandomSpeed() {
        this.speed =
            0.9 + Math.random() * 0.35;
    }

    /**
     * Lädt alle Lauf- und Todesbilder.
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

        this.loadImages([
            this.IMAGE_DEAD
        ]);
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
     * Startet die Bewegung nach links.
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
     * Startet die Laufanimation.
     *
     * @returns {void}
     */
    startAnimationInterval() {
        this.startInterval(() => {
            if (this.canAnimate()) {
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
     * Prüft, ob die Laufanimation abgespielt werden darf.
     *
     * @returns {boolean}
     */
    canAnimate() {
        return (
            !this.isDead &&
            (!this.world ||
                !this.world.stopDrawing)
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
        this.showDeadImage();
        this.scheduleRemoval();
    }

    /**
     * Zeigt das Todesbild des kleinen Huhns.
     *
     * @returns {void}
     */
    showDeadImage() {
        this.img =
            this.imageCache[
                this.IMAGE_DEAD
            ];
    }

    /**
     * Markiert das tote Huhn später zum Entfernen.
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
     * Stoppt Bewegung, Intervalle und Timeouts.
     *
     * @returns {void}
     */
    stop() {
        this.speed = 0;
        super.stop();
    }
}