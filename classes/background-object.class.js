class BackgroundObject extends MovableObject {
    width = 720;
    height = 480;

    /**
     * Erstellt ein Hintergrundobjekt.
     *
     * @param {string} imagePath
     * @param {number} x
     */
    constructor(imagePath, x) {
        super();

        this.loadImage(imagePath);
        this.x = x;
        this.y = 0;
    }
}