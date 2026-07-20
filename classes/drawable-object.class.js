class DrawableObject {
    x = 0;
    y = 0;
    width = 100;
    height = 100;

    img = null;
    imageCache = {};
    currentImage = 0;

    /**
     * Lädt ein einzelnes Bild.
     *
     * @param {string} path
     * @returns {void}
     */
    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
     * Lädt mehrere Bilder in den Bildspeicher.
     *
     * @param {string[]} images
     * @returns {void}
     */
    loadImages(images) {
        if (!Array.isArray(images)) {
            return;
        }

        images.forEach((path) => {
            const image = new Image();
            image.src = path;
            this.imageCache[path] = image;
        });
    }

    /**
     * Spielt eine Bildanimation ab.
     *
     * @param {string[]} images
     * @returns {void}
     */
    playAnimation(images) {
        if (!Array.isArray(images) || images.length === 0) {
            return;
        }

        const index = this.currentImage % images.length;
        const path = images[index];
        const image = this.imageCache[path];

        if (image) {
            this.img = image;
        }

        this.currentImage++;
    }

    /**
     * Zeichnet das Objekt auf das Canvas.
     *
     * @param {CanvasRenderingContext2D} ctx
     * @returns {void}
     */
    draw(ctx) {
        if (!ctx || !this.img) {
            return;
        }

        ctx.drawImage(
            this.img,
            this.x,
            this.y,
            this.width,
            this.height
        );
    }

    /**
     * Reservierte Methode für Kollisionsrahmen.
     *
     * @param {CanvasRenderingContext2D} ctx
     * @returns {void}
     */
    drawFrame(ctx) {
    }
}