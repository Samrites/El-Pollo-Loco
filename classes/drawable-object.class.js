class DrawableObject {
    img;
    imageCache = {};
    currentImage = 0;
    x = 120;
    y = 280;
    width = 100;
    height = 150;

    /**
     * Loads a single image.
     *
     * @param {string} path Path to the image.
     * @returns {void}
     */
    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
     * Draws the current image on the canvas.
     *
     * @param {CanvasRenderingContext2D} ctx Canvas context.
     * @returns {void}
     */
    draw(ctx) {
        if (
            !this.img ||
            !this.img.complete ||
            this.img.naturalWidth === 0
        ) {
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
     * Loads multiple images into the image cache.
     *
     * @param {string[]} images Image paths.
     * @returns {void}
     */
    loadImages(images) {
        images.forEach((path) => {
            const img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    /**
     * Draws the collision frame.
     *
     * @param {CanvasRenderingContext2D} ctx Canvas context.
     * @returns {void}
     */
    drawFrame(ctx) {
    }
}