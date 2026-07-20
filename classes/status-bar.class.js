class StatusBar extends DrawableObject {
    percentage = 100;
    type = 'health';

    /**
     * Erstellt eine Statusleiste.
     *
     * @param {string} type
     * @param {number} x
     * @param {number} y
     * @param {number} percentage
     */
    constructor(type, x, y, percentage) {
        super();

        this.type = type;
        this.x = x;
        this.y = y;
        this.width = 200;
        this.height = 60;

        this.setPercentage(percentage);
    }

    /**
     * Setzt den Prozentwert der Statusleiste.
     *
     * @param {number} percentage
     * @returns {void}
     */
    setPercentage(percentage) {
        this.percentage =
            this.limitPercentage(percentage);

        this.loadImage(
            this.getImagePath()
        );
    }

    /**
     * Begrenzt den Wert auf 0 bis 100.
     *
     * @param {number} percentage
     * @returns {number}
     */
    limitPercentage(percentage) {
        return Math.max(
            0,
            Math.min(100, percentage)
        );
    }

    /**
     * Gibt den passenden Bildpfad zurück.
     *
     * @returns {string}
     */
    getImagePath() {
        const value = this.getImageValue();

        if (this.type === 'coin') {
            return this.getCoinImagePath(value);
        }

        if (this.type === 'bottle') {
            return this.getBottleImagePath(value);
        }

        if (this.type === 'boss') {
            return this.getBossImagePath(value);
        }

        return this.getHealthImagePath(value);
    }

    /**
     * Gibt den Pfad der Lebensanzeige zurück.
     *
     * @param {number} value
     * @returns {string}
     */
    getHealthImagePath(value) {
        return (
            'img/7_statusbars/1_statusbar/' +
            '2_statusbar_health/green/' +
            `${value}.png`
        );
    }

    /**
     * Gibt den Pfad der Münzanzeige zurück.
     *
     * @param {number} value
     * @returns {string}
     */
    getCoinImagePath(value) {
        return (
            'img/7_statusbars/1_statusbar/' +
            '1_statusbar_coin/orange/' +
            `${value}.png`
        );
    }

    /**
     * Gibt den Pfad der Flaschenanzeige zurück.
     *
     * @param {number} value
     * @returns {string}
     */
    getBottleImagePath(value) {
        return (
            'img/7_statusbars/1_statusbar/' +
            '3_statusbar_bottle/orange/' +
            `${value}.png`
        );
    }

    /**
     * Gibt den Pfad der Bossanzeige zurück.
     *
     * @param {number} value
     * @returns {string}
     */
    getBossImagePath(value) {
        return (
            'img/7_statusbars/' +
            '2_statusbar_endboss/blue/' +
            `blue${value}.png`
        );
    }

    /**
     * Ermittelt die passende Bildstufe.
     *
     * @returns {number}
     */
    getImageValue() {
        if (this.percentage >= 100) {
            return 100;
        }

        if (this.percentage >= 80) {
            return 80;
        }

        if (this.percentage >= 60) {
            return 60;
        }

        if (this.percentage >= 40) {
            return 40;
        }

        if (this.percentage >= 20) {
            return 20;
        }

        return 0;
    }
}