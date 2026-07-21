class Coin extends MovableObject {
    offset = {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
    };

    /**
     * Erstellt eine sammelbare Münze.
     *
     * @param {number} x Horizontale Position.
     * @param {number} y Vertikale Position.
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