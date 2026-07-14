class SmallChicken extends MovableObject {
    y = 360;
    width = 60;
    height = 60;
    speed = 1.5;

    isDead = false;
    removalReady = false;

    IMAGES_WALKING = [
        'img/3_enemies_chicken/chicken_small/1_walk/1_w.png',
        'img/3_enemies_chicken/chicken_small/1_walk/2_w.png',
        'img/3_enemies_chicken/chicken_small/1_walk/3_w.png'
    ];

    IMAGE_DEAD =
        'img/3_enemies_chicken/chicken_small/2_dead/dead.png';

    constructor(x = 1100) {
        super();

        this.x = x;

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
        }, 160);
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