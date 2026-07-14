class Cloud extends MovableObject {
    y = 20;
    width = 720;
    height = 480;
    speed = 0.15;

    constructor(x) {
        super();

        this.x = x;
        this.loadImage(
            'img/5_background/layers/4_clouds/full.png'
        );

        this.animate();
    }

    animate() {
        this.startInterval(() => {
            this.x -= this.speed;

            if (this.x < -720) {
                this.x = 2160;
            }
        }, 1000 / 60);
    }

    stop() {
        this.stopIntervals();
    }
}