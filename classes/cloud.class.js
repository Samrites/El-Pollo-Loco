class Cloud extends MovableObject {
    y = 20;
    width = 500;
    height = 150;

    constructor() {
        super();
        this.loadImage('img/5_background/layers/4_clouds/1.png');
        this.x = Math.random() * 6000;
        this.speed = 0.15;
        this.animate();
    }

    animate() {
        this.startInterval(() => {
            if (!this.world || !this.world.gameEnded) {
                this.moveLeft();
            }
        }, 1000 / 60);
    }
}