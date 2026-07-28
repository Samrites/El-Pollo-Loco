class EndScreen extends DrawableObject {
    IMAGES_YOU_WIN = [
        "img/9_intro_outro_screens/You won, you lost/You won A.png"
    ];

    IMAGES_GAME_OVER = [
        "img/9_intro_outro_screens/You won, you lost/Game Over.png"
    ];

    /**
     * Creates the end screen.
     */
    constructor() {
        super();

        this.loadImages(this.IMAGES_YOU_WIN);
        this.loadImages(this.IMAGES_GAME_OVER);

        this.x = 0;
        this.y = 0;
        this.width = 720;
        this.height = 480;

        this.img = null;
    }

    /**
     * Displays the winning screen.
     *
     * @returns {void}
     */
    showWin() {
        const imagePath = this.IMAGES_YOU_WIN[0];
        this.img = this.imageCache[imagePath];
    }

    /**
     * Displays the game-over screen.
     *
     * @returns {void}
     */
    showLose() {
        const imagePath = this.IMAGES_GAME_OVER[0];
        this.img = this.imageCache[imagePath];
    }

    /**
     * Clears the currently displayed end screen.
     *
     * @returns {void}
     */
    reset() {
        this.img = null;
    }
}
