class Chicken extends MovableObject {
    y = 350;
    width = 80;
    height = 80;
    speed = 0.5;

    isDead = false;
    removalReady = false;

    offset = {
        top: 12,
        right: 12,
        bottom: 6,
        left: 12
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
     * Die Position kann später im Level überschrieben werden.
     *
     * @returns {void}
     */
    setRandomPosition() {
        this.x = 500 + Math.random() * 4500;
    }

    /**
     * Setzt eine zufällige Laufgeschwindigkeit.
     *
     * @returns {void}
     */
    setRandomSpeed() {
        this.speed =
            0.4 + Math.random() * 0.35;
    }

    /**
     * Lädt die Lauf- und Todesbilder.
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

        this.loadImageToCache(
            this.IMAGE_DEAD
        );
    }

    /**
     * Lädt ein einzelnes Bild in den Bildspeicher.
     *
     * @param {string} imagePath Bildpfad.
     * @returns {void}
     */
    loadImageToCache(imagePath) {
        const image = new Image();

        image.src = imagePath;
        this.imageCache[imagePath] = image;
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
        }, 180);
    }

    /**
     * Prüft, ob das Huhn laufen darf.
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
     * Prüft, ob die Laufanimation laufen darf.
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
        this.showDeadImage();
        this.scheduleRemoval();
    }

    /**
     * Zeigt das Todesbild aus dem Bildspeicher.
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
     * Markiert das tote Huhn zum Entfernen.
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