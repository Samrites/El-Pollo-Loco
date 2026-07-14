class Endboss extends MovableObject {
    x = 2200;
    y = -35;
    width = 300;
    height = 500;
    speed = 0.5;

    energy = 3;
    isHurt = false;
    isDead = false;
    deadAnimationFinished = false;
    deadFrameIndex = 0;

    IMAGES_WALKING = [
        'img/4_enemie_boss_chicken/1_walk/G1.png',
        'img/4_enemie_boss_chicken/1_walk/G2.png',
        'img/4_enemie_boss_chicken/1_walk/G3.png',
        'img/4_enemie_boss_chicken/1_walk/G4.png'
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

    constructor() {
        super();

        this.loadImage(this.IMAGES_WALKING[0]);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);

        this.animate();
    }

    animate() {
        this.startInterval(() => {
            this.playCurrentAnimation();
        }, 180);
    }

    playCurrentAnimation() {
        if (this.isDead) {
            this.playDeadAnimationOnce();
            return;
        }

        if (this.isHurt) {
            this.playAnimation(this.IMAGES_HURT);
            return;
        }

        this.playAnimation(this.IMAGES_WALKING);
    }

    playDeadAnimationOnce() {
        if (this.deadAnimationFinished) {
            return;
        }

        const path = this.IMAGES_DEAD[this.deadFrameIndex];
        this.img = this.imageCache[path];

        if (this.deadFrameIndex < this.IMAGES_DEAD.length - 1) {
            this.deadFrameIndex++;
        } else {
            this.deadAnimationFinished = true;
            this.stopIntervals();
        }
    }

    hit() {
        if (this.isDead) {
            return;
        }

        this.energy = Math.max(0, this.energy - 1);

        if (this.energy === 0) {
            this.startDeadAnimation();
        } else {
            this.startHurtAnimation();
        }
    }

    startHurtAnimation() {
        this.isHurt = true;
        this.currentImage = 0;

        setTimeout(() => {
            if (!this.isDead) {
                this.isHurt = false;
                this.currentImage = 0;
            }
        }, 600);
    }

    startDeadAnimation() {
        this.isDead = true;
        this.isHurt = false;
        this.deadFrameIndex = 0;
        this.deadAnimationFinished = false;
        this.currentImage = 0;
    }

    stop() {
        this.stopIntervals();
    }
}