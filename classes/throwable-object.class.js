class ThrowableObject extends MovableObject {
    IMAGES_ROTATION = [
        'img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ];

    IMAGES_SPLASH = [
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/5_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/6_bottle_splash.png'
    ];

    speedX = 10;
    speedY = -8;
    acceleration = 0.5;
    groundY = 360;

    splash = false;
    splashFinished = false;
    splashFrameIndex = 0;

    hitProcessed = false;
    removeFromWorld = false;

    offset = {
        top: 10,
        right: 10,
        bottom: 10,
        left: 10
    };

    /**
     * Erstellt eine geworfene Flasche.
     *
     * @param {number} x
     * @param {number} y
     * @param {boolean} otherDirection
     */
    constructor(x, y, otherDirection = false) {
        super();

        this.x = x;
        this.y = y;
        this.otherDirection = otherDirection;
        this.width = 60;
        this.height = 80;

        this.loadBottleImages();
        this.loadImage(this.IMAGES_ROTATION[0]);
        this.startThrowMovement();
        this.startBottleAnimation();
        playBottleThrowSound();
    }

    /**
     * Lädt Rotations- und Splash-Bilder.
     *
     * @returns {void}
     */
    loadBottleImages() {
        this.loadImages(this.IMAGES_ROTATION);
        this.loadImages(this.IMAGES_SPLASH);
    }

    /**
     * Startet die Bewegung der Flasche.
     *
     * @returns {void}
     */
    startThrowMovement() {
        this.startInterval(() => {
            if (!this.canBottleMove()) {
                return;
            }

            this.moveBottleHorizontally();
            this.moveBottleVertically();
            this.checkGroundImpact();
        }, 1000 / 60);
    }

    /**
     * Prüft, ob sich die Flasche bewegen darf.
     *
     * @returns {boolean}
     */
    canBottleMove() {
        if (
            this.splash ||
            this.removeFromWorld
        ) {
            return false;
        }

        return (
            !this.world ||
            !this.world.gameEnded
        );
    }

    /**
     * Bewegt die Flasche horizontal.
     *
     * @returns {void}
     */
    moveBottleHorizontally() {
        const direction =
            this.otherDirection ? -1 : 1;

        this.x += this.speedX * direction;
    }

    /**
     * Bewegt die Flasche vertikal.
     *
     * @returns {void}
     */
    moveBottleVertically() {
        this.y += this.speedY;
        this.speedY += this.acceleration;
    }

    /**
     * Prüft, ob die Flasche den Boden erreicht.
     *
     * @returns {void}
     */
    checkGroundImpact() {
        if (this.y < this.groundY) {
            return;
        }

        this.y = this.groundY;
        this.splashBottle();
    }

    /**
     * Startet die Flaschenanimation.
     *
     * @returns {void}
     */
    startBottleAnimation() {
        this.startInterval(() => {
            if (this.removeFromWorld) {
                return;
            }

            this.updateBottleAnimation();
        }, 100);
    }

    /**
     * Wählt Rotation oder Splash aus.
     *
     * @returns {void}
     */
    updateBottleAnimation() {
        if (this.splash) {
            this.playSplashAnimationOnce();
            return;
        }

        this.playAnimation(
            this.IMAGES_ROTATION
        );
    }

    /**
     * Spielt die Splash-Animation einmal ab.
     *
     * @returns {void}
     */
    playSplashAnimationOnce() {
        if (this.splashFinished) {
            return;
        }

        const imagePath =
            this.IMAGES_SPLASH[
                this.splashFrameIndex
            ];

        const image =
            this.imageCache[imagePath];

        if (image) {
            this.img = image;
        }

        this.advanceSplashAnimation();
    }

    /**
     * Wechselt zum nächsten Splash-Bild.
     *
     * @returns {void}
     */
    advanceSplashAnimation() {
        const lastFrame =
            this.IMAGES_SPLASH.length - 1;

        if (
            this.splashFrameIndex <
            lastFrame
        ) {
            this.splashFrameIndex++;
            return;
        }

        this.finishSplashAnimation();
    }

    /**
     * Beendet die Splash-Animation.
     *
     * @returns {void}
     */
    finishSplashAnimation() {
        this.splashFinished = true;
        this.removeFromWorld = true;
        this.stopIntervals();
    }

    /**
     * Startet den Splash nach einem Treffer.
     *
     * @returns {void}
     */
    splashBottle() {
        if (this.splash) {
            return;
        }

        this.splash = true;
        this.hitProcessed = true;
        this.speedX = 0;
        this.speedY = 0;
        this.splashFrameIndex = 0;
        this.currentImage = 0;
    }

    /**
     * Stoppt die Flasche vollständig.
     *
     * @returns {void}
     */
    stop() {
        this.speedX = 0;
        this.speedY = 0;
        super.stop();
    }
}