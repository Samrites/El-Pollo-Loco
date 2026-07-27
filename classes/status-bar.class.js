class StatusBar extends DrawableObject {
    IMAGES_HEALTH = [
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/2_statusbar_health/green/0.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/2_statusbar_health/green/20.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/2_statusbar_health/green/40.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/2_statusbar_health/green/60.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/2_statusbar_health/green/80.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/2_statusbar_health/green/100.png"
    ];

    IMAGES_COINS = [
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/1_statusbar_coin/orange/0.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/1_statusbar_coin/orange/20.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/1_statusbar_coin/orange/40.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/1_statusbar_coin/orange/60.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/1_statusbar_coin/orange/80.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/1_statusbar_coin/orange/100.png"
    ];

    IMAGES_BOTTLES = [
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/3_statusbar_bottle/blue/0.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/3_statusbar_bottle/blue/20.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/3_statusbar_bottle/blue/40.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/3_statusbar_bottle/blue/60.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/3_statusbar_bottle/blue/80.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/1_statusbar/3_statusbar_bottle/blue/100.png"
    ];

    IMAGES_ENDBOSS = [
        "img/6_salsa_bottle/7_statusbars/7_statusbars/2_statusbar_endboss/green/green0.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/2_statusbar_endboss/green/green20.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/2_statusbar_endboss/green/green40.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/2_statusbar_endboss/green/green60.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/2_statusbar_endboss/green/green80.png",
        "img/6_salsa_bottle/7_statusbars/7_statusbars/2_statusbar_endboss/green/green100.png"
    ];

    percentage = 100;

    /**
     * Creates the status bar and loads all status images.
     *
     * @returns {void}
     */
    constructor() {
        super();

        this.loadImages(this.IMAGES_HEALTH);
        this.loadImages(this.IMAGES_COINS);
        this.loadImages(this.IMAGES_BOTTLES);
        this.loadImages(this.IMAGES_ENDBOSS);

        this.x = 50;
        this.y = 5;
        this.width = 200;
        this.height = 50;

        this.setPercentage(100);
    }

    /**
     * Updates the health status.
     *
     * @param {number} percentage
     * @returns {void}
     */
    setPercentage(percentage) {
        this.percentage = percentage;
        this.img =
            this.imageCache[
                this.IMAGES_HEALTH[this.resolvePercentImageIndex()]
            ];
    }

    /**
     * Updates the coin status.
     *
     * @param {number} percentage
     * @returns {void}
     */
    collectCoin(percentage) {
        this.percentage = percentage;
        this.img =
            this.imageCache[
                this.IMAGES_COINS[this.resolvePercentImageIndex()]
            ];
    }

    /**
     * Updates the bottle status.
     *
     * @param {number} percentage
     * @returns {void}
     */
    collectBottle(percentage) {
        this.percentage = percentage;
        this.img =
            this.imageCache[
                this.IMAGES_BOTTLES[this.resolvePercentImageIndex()]
            ];
    }

    /**
     * Updates the endboss health status.
     *
     * @param {number} percentage
     * @returns {void}
     */
    healthEndboss(percentage) {
        this.percentage = percentage;
        this.img =
            this.imageCache[
                this.IMAGES_ENDBOSS[this.resolvePercentImageIndex()]
            ];
    }

    /**
     * Returns the matching image index.
     *
     * @returns {number}
     */
    resolvePercentImageIndex() {
        if (this.percentage >= 100) return 5;
        if (this.percentage >= 80) return 4;
        if (this.percentage >= 60) return 3;
        if (this.percentage >= 40) return 2;
        if (this.percentage > 0) return 1;
        return 0;
    }
}