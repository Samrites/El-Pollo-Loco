class Character extends MovableObject {
    x = 120;
    y = 180;
    width = 100;
    height = 250;
    speed = 8;

    groundY = 180;
    speedY = 0;
    acceleration = 1;
    jumpStrength = 18;

    energy = 100;
    lastHit = 0;

    isJumping = false;
    jumpKeyPressed = false;

    IMAGES_IDLE = [
        'img/2_character_pepe/1_idle/idle/I-1.png',
        'img/2_character_pepe/1_idle/idle/I-2.png',
        'img/2_character_pepe/1_idle/idle/I-3.png',
        'img/2_character_pepe/1_idle/idle/I-4.png',
        'img/2_character_pepe/1_idle/idle/I-5.png',
        'img/2_character_pepe/1_idle/idle/I-6.png',
        'img/2_character_pepe/1_idle/idle/I-7.png',
        'img/2_character_pepe/1_idle/idle/I-8.png',
        'img/2_character_pepe/1_idle/idle/I-9.png',
        'img/2_character_pepe/1_idle/idle/I-10.png'
    ];

    IMAGES_WALKING = [
        'img/2_character_pepe/2_walk/W-21.png',
        'img/2_character_pepe/2_walk/W-22.png',
        'img/2_character_pepe/2_walk/W-23.png',
        'img/2_character_pepe/2_walk/W-24.png',
        'img/2_character_pepe/2_walk/W-25.png',
        'img/2_character_pepe/2_walk/W-26.png'
    ];

    IMAGES_JUMPING = [
        'img/2_character_pepe/3_jump/J-31.png',
        'img/2_character_pepe/3_jump/J-32.png',
        'img/2_character_pepe/3_jump/J-33.png',
        'img/2_character_pepe/3_jump/J-34.png',
        'img/2_character_pepe/3_jump/J-35.png',
        'img/2_character_pepe/3_jump/J-36.png',
        'img/2_character_pepe/3_jump/J-37.png',
        'img/2_character_pepe/3_jump/J-38.png',
        'img/2_character_pepe/3_jump/J-39.png'
    ];

    IMAGES_HURT = [
        'img/2_character_pepe/4_hurt/H-41.png',
        'img/2_character_pepe/4_hurt/H-42.png',
        'img/2_character_pepe/4_hurt/H-43.png'
    ];

    IMAGES_DEAD = [
        'img/2_character_pepe/5_dead/D-51.png',
        'img/2_character_pepe/5_dead/D-52.png',
        'img/2_character_pepe/5_dead/D-53.png',
        'img/2_character_pepe/5_dead/D-54.png',
        'img/2_character_pepe/5_dead/D-55.png',
        'img/2_character_pepe/5_dead/D-56.png',
        'img/2_character_pepe/5_dead/D-57.png'
    ];

    constructor() {
        super();

        this.loadCharacterImages();
        this.loadImage(this.IMAGES_IDLE[0]);
        this.animate();
    }

    loadCharacterImages() {
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
    }

    animate() {
        this.startMovementInterval();
        this.startAnimationInterval();
    }

    startMovementInterval() {
        this.startInterval(() => {
            if (!this.world || this.isDead()) {
                return;
            }

            this.moveCharacter();
            this.handleJumpInput();
            this.applyGravity();

            this.world.camera_x = -this.x + 100;
        }, 1000 / 60);
    }

    startAnimationInterval() {
        this.startInterval(() => {
            if (!this.world) {
                return;
            }

            this.playCurrentAnimation();
        }, 120);
    }

    playCurrentAnimation() {
        if (this.isDead()) {
            this.playAnimation(this.IMAGES_DEAD);
        } else if (this.isHurt()) {
            this.playAnimation(this.IMAGES_HURT);
        } else if (this.isJumping) {
            this.playAnimation(this.IMAGES_JUMPING);
        } else if (this.isWalking()) {
            this.playAnimation(this.IMAGES_WALKING);
        } else {
            this.playAnimation(this.IMAGES_IDLE);
        }
    }

    isWalking() {
        return (
            this.world.keyboard.RIGHT ||
            this.world.keyboard.LEFT
        );
    }

    moveCharacter() {
        if (
            this.world.keyboard.RIGHT &&
            this.x < this.world.level_end_x
        ) {
            this.moveRight();
            this.otherDirection = false;
        }

        if (
            this.world.keyboard.LEFT &&
            this.x > 0
        ) {
            this.x -= this.speed;
            this.otherDirection = true;
        }
    }

    handleJumpInput() {
        if (
            this.world.keyboard.SPACE &&
            !this.jumpKeyPressed &&
            !this.isJumping
        ) {
            this.jump();
            this.jumpKeyPressed = true;
        }

        if (!this.world.keyboard.SPACE) {
            this.jumpKeyPressed = false;
        }
    }

    jump() {
        if (this.isJumping || this.isDead()) {
            return;
        }

        this.isJumping = true;
        this.speedY = -this.jumpStrength;
    }

    applyGravity() {
        if (!this.isJumping) {
            return;
        }

        this.y += this.speedY;
        this.speedY += this.acceleration;

        if (this.y >= this.groundY) {
            this.resetToGround();
        }
    }

    resetToGround() {
        this.y = this.groundY;
        this.speedY = 0;
        this.isJumping = false;
    }

    hit(damage = 20) {
        if (this.isDead()) {
            return;
        }

        this.energy = Math.max(0, this.energy - damage);
        this.lastHit = Date.now();
        this.currentImage = 0;
    }

    isHurt() {
        const timeSinceLastHit = Date.now() - this.lastHit;
        return timeSinceLastHit < 600;
    }

    isDead() {
        return this.energy <= 0;
    }

    stop() {
        this.stopIntervals();
        this.world = null;
    }
}