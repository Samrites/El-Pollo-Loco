class Cloud extends MovableObject {
    y = 10;
    width = 560;
    height = 180;

    /**
     * Creates a cloud at a defined level position.
     *
     * @param {number} x Horizontal start position.
     */
    constructor(x = 0) {
        super();
        this.loadImage("img/5_background/layers/4_clouds/1.png");
        this.x = x;
        this.speed = 0.12;
        this.animate();
    }

    /**
     * Moves the cloud while the game is active.
     *
     * @returns {void}
     */
    animate() {
        this.startInterval(() => {
            if (!this.world || !this.world.gameEnded) {
                this.moveLeft();
            }
        }, 1000 / 60);
    }
}
