class StatusBar extends DrawableObject {
    percentage = 100;
    type = 'health';

    IMAGES_HEALTH = [
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/0.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/20.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/40.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/60.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/80.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/100.png'
    ];

    IMAGES_COIN = [
        'img/7_statusbars/1_statusbar/1_statusbar_coin/orange/0.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/orange/20.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/orange/40.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/orange/60.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/orange/80.png',
        'img/7_statusbars/1_statusbar/1_statusbar_coin/orange/100.png'
    ];

    IMAGES_BOTTLE = [
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/0.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/20.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/40.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/60.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/80.png',
        'img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/100.png'
    ];

    IMAGES_BOSS = [
        'img/7_statusbars/2_statusbar_endboss/blue/blue0.png',
        'img/7_statusbars/2_statusbar_endboss/blue/blue20.png',
        'img/7_statusbars/2_statusbar_endboss/blue/blue40.png',
        'img/7_statusbars/2_statusbar_endboss/blue/blue60.png',
        'img/7_statusbars/2_statusbar_endboss/blue/blue80.png',
        'img/7_statusbars/2_statusbar_endboss/blue/blue100.png'
    ];

    /**
     * Erstellt eine Statusleiste.
     *
     * @param {string} type Typ der Statusleiste.
     * @param {number} x Horizontale Position.
     * @param {number} y Vertikale Position.
     * @param {number} percentage Startwert in Prozent.
     */
    constructor(type, x, y, percentage = 100) {
        super();

        this.setProperties(type, x, y);
        this.loadStatusImages();
        this.setPercentage(percentage);
    }

    /**
     * Setzt Typ, Position und Größe.
     *
     * @param {string} type
     * @param {number} x
     * @param {number} y
     * @returns {void}
     */
    setProperties(type, x, y) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.width = 200;
        this.height = 60;
    }

    /**
     * Lädt alle Bilder der ausgewählten Statusleiste vor.
     *
     * @returns {void}
     */
    loadStatusImages() {
        const images = this.getImageCollection();

        this.loadImages(images);
        this.loadImage(images[images.length - 1]);
    }

    /**
     * Setzt den Prozentwert und aktualisiert das Bild.
     *
     * @param {number} percentage
     * @returns {void}
     */
    setPercentage(percentage) {
        this.percentage =
            this.limitPercentage(percentage);

        this.updateImage();
    }

    /**
     * Setzt das passende bereits geladene Bild.
     *
     * @returns {void}
     */
    updateImage() {
        const images =
            this.getImageCollection();

        const index =
            this.resolveImageIndex();

        const imagePath =
            images[index];

        const image =
            this.imageCache[imagePath];

        if (image) {
            this.img = image;
        }
    }

    /**
     * Gibt die Bildliste des aktuellen Typs zurück.
     *
     * @returns {string[]}
     */
    getImageCollection() {
        if (this.type === 'coin') {
            return this.IMAGES_COIN;
        }

        if (this.type === 'bottle') {
            return this.IMAGES_BOTTLE;
        }

        if (this.type === 'boss') {
            return this.IMAGES_BOSS;
        }

        return this.IMAGES_HEALTH;
    }

    /**
     * Begrenzt einen Wert auf 0 bis 100 Prozent.
     *
     * @param {number} percentage
     * @returns {number}
     */
    limitPercentage(percentage) {
        const validPercentage =
            Number.isFinite(percentage)
                ? percentage
                : 0;

        return Math.max(
            0,
            Math.min(100, validPercentage)
        );
    }

    /**
     * Ermittelt den passenden Bildindex.
     *
     * @returns {number}
     */
    resolveImageIndex() {
        if (this.percentage >= 100) {
            return 5;
        }

        if (this.percentage >= 80) {
            return 4;
        }

        if (this.percentage >= 60) {
            return 3;
        }

        if (this.percentage >= 40) {
            return 2;
        }

        if (this.percentage >= 20) {
            return 1;
        }

        return 0;
    }
}