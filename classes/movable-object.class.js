class MovableObject extends DrawableObject {
    speed = 0.15;
    otherDirection = false;
    world;

    intervalIds = [];

    moveRight() {
        this.x += this.speed;
    }

    moveLeft() {
        this.startInterval(() => {
            this.x -= this.speed;
        }, 1000 / 60);
    }

    startInterval(callback, delay) {
        const intervalId = setInterval(callback, delay);
        this.intervalIds.push(intervalId);

        return intervalId;
    }

    stopIntervals() {
        this.intervalIds.forEach((intervalId) => {
            clearInterval(intervalId);
        });

        this.intervalIds = [];
    }
}