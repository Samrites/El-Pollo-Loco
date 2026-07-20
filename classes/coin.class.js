class Coin extends MovableObject {
    offset = {
        top: 8,
        right: 8,
        bottom: 8,
        left: 8
    };

    /**
     * Erstellt eine sammelbare Münze.
     *
     * @param {number} x
     * @param {number} y
     */
    constructor(x = 280, y = 280) {
        super();

        this.x = x;
        this.y = y;
        this.width = 60;
        this.height = 60;

        this.loadImage(
            'img/8_coin/coin_1.png'
        );
    }
}