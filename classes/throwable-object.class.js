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

    splash = false;
    splashFinished = false;
    splashFrameIndex = 0;

    hitProcessed = false;
    removeFromWorld = false;

    constructor(x, y) {
        super();

        this.x = x;
        this.y = y;
        this.width = 60;
        this.height = 80;

        this.loadImage(this.IMAGES_ROTATION[0]);
        this.loadImages(this.IMAGES_ROTATION);
        this.loadImages(this.IMAGES_SPLASH);

        this.startThrowMovement();
        this.startBottleAnimation();
    }

    startThrowMovement() {
        this.startInterval(() => {
            if (this.splash) {
                return;
            }

            this.x += this.speedX;
            this.y += this.speedY;
            this.speedY += this.acceleration;
        }, 1000 / 60);
    }

    startBottleAnimation() {
        this.startInterval(() => {
            if (this.splash) {
                this.playSplashAnimationOnce();
            } else {
                this.playAnimation(this.IMAGES_ROTATION);
            }
        }, 100);
    }

    playSplashAnimationOnce() {
        if (this.splashFinished) {
            return;
        }

        const path =
            this.IMAGES_SPLASH[this.splashFrameIndex];

        this.img = this.imageCache[path];

        if (
            this.splashFrameIndex <
            this.IMAGES_SPLASH.length - 1
        ) {
            this.splashFrameIndex++;
        } else {
            this.splashFinished = true;
            this.removeFromWorld = true;
            this.stopIntervals();
        }
    }

    splashBottle() {
        if (this.splash) {
            return;
        }

        this.splash = true;
        this.speedX = 0;
        this.speedY = 0;
        this.splashFrameIndex = 0;
        this.currentImage = 0;
    }

    stop() {
        this.stopIntervals();
    }
}