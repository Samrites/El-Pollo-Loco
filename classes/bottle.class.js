class Bottle extends MovableObject {
    offset = {
        top: 8,
        right: 10,
        bottom: 5,
        left: 10
    };

    /**
     * Erstellt eine sammelbare Flasche.
     *
     * @param {number} x
     * @param {number} y
     */
    constructor(x = 400, y = 350) {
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