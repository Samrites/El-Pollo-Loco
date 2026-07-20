class Cloud extends MovableObject {
    y = 20;
    width = 720;
    height = 480;
    speed = 0.15;

    /**
     * Erstellt eine Wolke.
     *
     * @param {number} x
     */
    constructor(x = 0) {
        super();

        this.x = x;

        this.loadImage(
            'img/5_background/layers/4_clouds/full.png'
        );

        this.animate();
    }

    /**
     * Startet die Bewegung der Wolke.
     *
     * @returns {void}
     */
    animate() {
        this.startInterval(() => {
            if (!this.canMove()) {
                return;
            }

            this.moveCloud();
            this.resetCloudPosition();
        }, 1000 / 60);
    }

    /**
     * Prüft, ob die Wolke bewegt werden darf.
     *
     * @returns {boolean}
     */
    canMove() {
        return (
            !this.world ||
            !this.world.gameEnded
        );
    }

    /**
     * Bewegt die Wolke nach links.
     *
     * @returns {void}
     */
    moveCloud() {
        this.x -= this.speed;
    }

    /**
     * Setzt die Wolke hinter das Level zurück.
     *
     * @returns {void}
     */
    resetCloudPosition() {
        if (this.x >= -this.width) {
            return;
        }

        this.x = this.getResetPosition();
    }

    /**
     * Ermittelt die neue Position der Wolke.
     *
     * @returns {number}
     */
    getResetPosition() {
        if (
            this.world &&
            typeof this.world.level_end_x === 'number'
        ) {
            return (
                this.world.level_end_x +
                Math.random() * 1000
            );
        }

        return 6000 + Math.random() * 1000;
    }

    /**
     * Stoppt die Wolke vollständig.
     *
     * @returns {void}
     */
    stop() {
        this.speed = 0;
        super.stop();
    }
}