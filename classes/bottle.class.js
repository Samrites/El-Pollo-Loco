class Bottle extends MovableObject {
    offset = {
        top: 16,
        right: 15,
        bottom: 10,
        left: 15
    };

    /**
     * Erstellt eine sammelbare Salsa-Flasche.
     *
     * @param {number} x Horizontale Position.
     * @param {number} y Vertikale Position.
     */
    constructor(x = 400, y = 360) {
        super();

        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 70;

        this.loadImage(
            'img/6_salsa_bottle/1_salsa_bottle_on_ground.png'
        );
    }
}