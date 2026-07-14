class Chicken extends MovableObject {
    y = 330;
    width = 80;
    height = 80;
    speed = 0.5;

    isDead = false;
    removalReady = false;

    IMAGES_WALKING = [
        'img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/3_w.png'
    ];

    IMAGE_DEAD =
        'img/3_enemies_chicken/chicken_normal/2_dead/dead.png';

    constructor() {
        super();

        this.x = 300 + Math.random() * 1800;
        this.speed = 0.5 + Math.random() * 0.4;

        this.loadImage(this.IMAGES_WALKING[0]);
        this.loadImages(this.IMAGES_WALKING);

        this.animate();
    }

    animate() {
        this.startMovementInterval();
        this.startAnimationInterval();
    }

    startMovementInterval() {
        this.startInterval(() => {
            if (this.isDead) {
                return;
            }

            this.x -= this.speed;
        }, 1000 / 60);
    }

    startAnimationInterval() {
        this.startInterval(() => {
            if (this.isDead) {
                return;
            }

            this.playAnimation(this.IMAGES_WALKING);
        }, 180);
    }

    die() {
        if (this.isDead) {
            return;
        }

        this.isDead = true;
        this.speed = 0;
        this.loadImage(this.IMAGE_DEAD);

        setTimeout(() => {
            this.removalReady = true;
            this.stopIntervals();
        }, 800);
    }

    stop() {
        this.stopIntervals();
    }
}