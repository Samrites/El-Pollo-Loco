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
     * @param {string} path Bildpfad.
     * @returns {void}
     */
    loadImage(path) {
        if (!path) {
            return;
        }

        this.img = new Image();
        this.img.src = path;
    }

    /**
     * Lädt mehrere Bilder in den Bildspeicher.
     *
     * @param {string[]} images Bildpfade.
     * @returns {void}
     */
    loadImages(images) {
        if (!Array.isArray(images)) {
            return;
        }

        images.forEach((path) => {
            this.loadImageToCache(path);
        });
    }

    /**
     * Lädt ein Bild in den Bildspeicher.
     *
     * @param {string} path Bildpfad.
     * @returns {void}
     */
    loadImageToCache(path) {
        if (!path || this.imageCache[path]) {
            return;
        }

        const image = new Image();
        image.src = path;
        this.imageCache[path] = image;
    }

    /**
     * Zeichnet das Objekt auf das Canvas.
     *
     * @param {CanvasRenderingContext2D} ctx Canvas-Kontext.
     * @returns {void}
     */
    draw(ctx) {
        if (!this.canDraw(ctx)) {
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
     * Prüft, ob das Objekt gezeichnet werden kann.
     *
     * @param {CanvasRenderingContext2D} ctx Canvas-Kontext.
     * @returns {boolean}
     */
    canDraw(ctx) {
        return Boolean(
            ctx &&
            this.img &&
            this.img.complete &&
            this.img.naturalWidth > 0
        );
    }

    /**
     * Reservierte Methode für einen Kollisionsrahmen.
     *
     * @param {CanvasRenderingContext2D} ctx Canvas-Kontext.
     * @returns {void}
     */
    drawFrame(ctx) {
    }
}