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
        top: 12,
        right: 12,
        bottom: 12,
        left: 12
    };

    /**
     * Erstellt eine geworfene Flasche.
     *
     * @param {number} x Horizontale Startposition.
     * @param {number} y Vertikale Startposition.
     * @param {boolean} otherDirection Wurfrichtung nach links.
     */
    constructor(x, y, otherDirection = false) {
        super();

        this.x = x;
        this.y = y;
        this.otherDirection = otherDirection;
        this.width = 50;
        this.height = 70;

        this.loadBottleImages();
        this.loadImage(this.IMAGES_ROTATION[0]);
        this.startThrow();
    }

    /**
     * Lädt alle Rotations- und Splash-Bilder.
     *
     * @returns {void}
     */
    loadBottleImages() {
        this.loadImages(this.IMAGES_ROTATION);
        this.loadImages(this.IMAGES_SPLASH);
    }

    /**
     * Startet Bewegung, Animation und Sound.
     *
     * @returns {void}
     */
    startThrow() {
        this.startThrowMovement();
        this.startBottleAnimation();
        this.playThrowSound();
    }

    /**
     * Spielt den Wurfsound ab.
     *
     * @returns {void}
     */
    playThrowSound() {
        if (
            typeof playBottleThrowSound ===
            'function'
        ) {
            playBottleThrowSound();
        }
    }

    /**
     * Startet die Flugbewegung.
     *
     * @returns {void}
     */
    startThrowMovement() {
        this.startInterval(() => {
            if (!this.canBottleMove()) {
                return;
            }

            this.updateBottlePosition();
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
     * Aktualisiert die Position der Flasche.
     *
     * @returns {void}
     */
    updateBottlePosition() {
        this.moveBottleHorizontally();
        this.moveBottleVertically();
    }

    /**
     * Bewegt die Flasche nach links oder rechts.
     *
     * @returns {void}
     */
    moveBottleHorizontally() {
        const direction =
            this.otherDirection ? -1 : 1;

        this.x +=
            this.speedX * direction;
    }

    /**
     * Bewegt die Flasche nach oben und unten.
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
     * Startet die Rotations- und Splash-Animation.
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
     * Wählt die aktuelle Animation aus.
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

        this.showCurrentSplashFrame();
        this.advanceSplashAnimation();
    }

    /**
     * Zeigt das aktuelle Splash-Bild.
     *
     * @returns {void}
     */
    showCurrentSplashFrame() {
        const imagePath =
            this.IMAGES_SPLASH[
                this.splashFrameIndex
            ];

        const image =
            this.imageCache[imagePath];

        if (image) {
            this.img = image;
        }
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