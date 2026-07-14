class StatusBar extends DrawableObject {
    percentage = 100;
    type = 'health';

    constructor(type, x, y, percentage) {
        super();

        this.type = type;
        this.x = x;
        this.y = y;
        this.width = 200;
        this.height = 60;

        this.setPercentage(percentage);
    }

    setPercentage(percentage) {
        this.percentage = this.limitPercentage(percentage);
        this.loadImage(this.getImagePath());
    }

    limitPercentage(percentage) {
        return Math.max(0, Math.min(100, percentage));
    }

    getImagePath() {
        const value = this.getImageValue();

        if (this.type === 'coin') {
            return `img/7_statusbars/1_statusbar/1_statusbar_coin/orange/${value}.png`;
        }

        if (this.type === 'bottle') {
            return `img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/${value}.png`;
        }

        return `img/7_statusbars/1_statusbar/2_statusbar_health/green/${value}.png`;
    }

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