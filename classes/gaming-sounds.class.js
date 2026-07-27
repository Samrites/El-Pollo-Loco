class GamingSounds {
    startScreenVolume = 0.08;
    gameplayBackgroundVolume = 0.06;
    jumpVolume = 0.12;
    coinCollectVolume = 0.12;
    jumpSound = new Audio("audio/jump-sound.mp3");
    snoreSound = new Audio("audio/snore-sound.wav");
    characterHurtSound = new Audio("audio/hurt-sound.mp3");
    characterDeathSound = new Audio("audio/game-over-sound.mp3");
    enemyHitSound = new Audio("audio/enemy-hit-sound.mp3");
    endbossHitSound = new Audio("audio/enemy-hit-sound.mp3");
    endbossDeathSound = new Audio("audio/game-over-sound.mp3");
    coinCollectSound = new Audio("audio/coin-sound.mp3");
    bottleCollectSound = new Audio("audio/bottle-collect-sound.mp3");
    bottleSplashSound = new Audio("audio/bottle-splash-sound.mp3");
    startScreenMusic = new Audio("audio/background-music.mp3");
    endScreenLoseSound = new Audio("audio/game-over-sound.mp3");
    endScreenWinSound = new Audio("audio/win-sound.mp3");
    muted = false;
    /**
     * Creates the sound manager and restores the saved mute state.
     *
     * @returns {void}
     */
    constructor() {
        this.muted = this.loadMuteState();
        this.applyCustomVolumes();
        this.applyMuteState();
    }
    /**
     * Applies individual volume settings to all sounds.
     *
     * @returns {void}
     */
    applyCustomVolumes() {
        this.applyAmbientVolumes();
        this.applyCharacterVolumes();
        this.applyEnemyVolumes();
        this.applyCollectableVolumes();
        this.applyEndScreenVolumes();
    }
    applyAmbientVolumes() {
        this.startScreenMusic.volume = this.startScreenVolume;
        this.jumpSound.volume = this.jumpVolume;
        this.snoreSound.volume = 0.08;
        this.snoreSound.loop = true;
    }
    applyCharacterVolumes() {
        this.characterHurtSound.volume = 0.12;
        this.characterDeathSound.volume = 0.1;
    }
    applyEnemyVolumes() {
        this.enemyHitSound.volume = 0.1;
        this.endbossHitSound.volume = 0.1;
        this.endbossDeathSound.volume = 0.1;
    }
    applyCollectableVolumes() {
        this.coinCollectSound.volume = this.coinCollectVolume;
        this.bottleCollectSound.volume = 0.1;
        this.bottleSplashSound.volume = 0.18;
    }

    applyEndScreenVolumes() {
        this.endScreenLoseSound.volume = 0.1;
        this.endScreenWinSound.volume = 0.12;
    }

    /**
     * Returns all audio objects.
     *
     * @returns {Audio[]}
     */
    getAllSounds() {
        return [
            ...this.getCharacterSounds(),
            ...this.getEnemySounds(),
            ...this.getCollectableSounds(),
            ...this.getMusicAndEndSounds()
        ];
    }

    getCharacterSounds() {
        return [this.jumpSound, this.snoreSound,
            this.characterHurtSound, this.characterDeathSound];
    }

    getEnemySounds() {
        return [this.enemyHitSound, this.endbossHitSound,
            this.endbossDeathSound];
    }

    getCollectableSounds() {
        return [this.coinCollectSound, this.bottleCollectSound,
            this.bottleSplashSound];
    }

    getMusicAndEndSounds() {
        return [this.startScreenMusic, this.endScreenLoseSound,
            this.endScreenWinSound];
    }

    /**
     * Loads the saved mute setting.
     *
     * @returns {boolean}
     */
    loadMuteState() {
        return localStorage.getItem("globalMute") === "true";
    }

    /**
     * Saves the current mute setting.
     *
     * @returns {void}
     */
    saveMuteState() {
        localStorage.setItem(
            "globalMute",
            String(this.muted)
        );
    }

    /**
     * Applies the mute setting to every sound.
     *
     * @returns {void}
     */
    applyMuteState() {
        this.getAllSounds().forEach((sound) => {
            sound.muted = this.muted;
        });
    }

    /**
     * Returns the current mute state.
     *
     * @returns {boolean}
     */
    isMuted() {
        return this.muted;
    }

    /**
     * Toggles the mute state.
     *
     * @returns {boolean}
     */
    toggleMute() {
        this.muted = !this.muted;
        this.applyMuteState();
        this.saveMuteState();

        return this.muted;
    }

    /**
     * Plays an audio object.
     *
     * Browser autoplay restrictions are handled silently.
     *
     * @param {Audio} sound Audio object to play.
     * @param {boolean} restart Whether playback starts from the beginning.
     * @returns {void}
     */
    playSound(sound, restart = true) {
        if (!sound || this.muted) {return;}
        if (restart) {sound.currentTime = 0;}
        const playPromise = sound.play();
        if (playPromise && typeof playPromise.catch === "function") {playPromise.catch(() => {});}
    }


    /**
     * Starts the sleeping sound.
     *
     * @returns {void}
     */
    playSnore() {
        this.playSound(this.snoreSound, false);
    }

    /**
     * Stops the sleeping sound.
     *
     * @returns {void}
     */
    stopSnore() {
        this.snoreSound.pause();
        this.snoreSound.currentTime = 0;
    }
    /**
     * Plays the jump sound.
     *
     * @returns {void}
     */
    playJump() {
        this.playSound(this.jumpSound);
    }

    /**
     * Plays the character hurt sound.
     *
     * @returns {void}
     */
    playCharacterHurt() {
        this.playSound(
            this.characterHurtSound
        );
    }

    /**
     * Plays the character death sound.
     *
     * @returns {void}
     */
    playCharacterDeath() {
        this.characterDeathSound.loop = false;

        this.playSound(
            this.characterDeathSound
        );
    }

    /**
     * Plays the enemy hit sound.
     *
     * @returns {void}
     */
    playEnemyHit() {
        this.playSound(this.enemyHitSound);
    }

    /**
     * Plays the endboss hit sound.
     *
     * @returns {void}
     */
    playEndbossHit() {
        this.playSound(
            this.endbossHitSound
        );
    }

    /**
     * Plays the endboss death sound.
     *
     * @returns {void}
     */
    playEndbossDeath() {
        this.endbossDeathSound.loop = false;

        this.playSound(
            this.endbossDeathSound
        );
    }

    /**
     * Plays the coin collection sound.
     *
     * @returns {void}
     */
    playCoinCollect() {
        this.playSound(
            this.coinCollectSound
        );
    }

    /**
     * Plays the bottle collection sound.
     *
     * @returns {void}
     */
    playBottleCollect() {
        this.playSound(
            this.bottleCollectSound
        );
    }

    /**
     * Plays the bottle splash sound.
     *
     * @returns {void}
     */
    playBottleSplash() {
        this.playSound(
            this.bottleSplashSound
        );
    }

    /**
     * Starts the menu music.
     *
     * @returns {void}
     */
    playStartScreenLoop() {
        this.startScreenMusic.loop = true;
        this.startScreenMusic.volume =
            this.startScreenVolume;

        this.playSound(
            this.startScreenMusic,
            false
        );
    }

    /**
     * Starts the gameplay background music.
     *
     * @returns {void}
     */
    playGameplayBackgroundLoop() {
        this.startScreenMusic.loop = true;
        this.startScreenMusic.volume =
            this.gameplayBackgroundVolume;

        this.playSound(
            this.startScreenMusic,
            false
        );
    }

    /**
     * Stops the background music.
     *
     * @returns {void}
     */
    stopStartScreenLoop() {
        this.startScreenMusic.pause();
        this.startScreenMusic.currentTime = 0;
    }

    /**
     * Stops all sounds.
     *
     * @returns {void}
     */
    stopAllSounds() {
        this.getAllSounds().forEach((sound) => {
            sound.pause();
            sound.currentTime = 0;
        });
    }

    /**
     * Toggles the background music.
     *
     * @returns {boolean}
     */
    toggleStartScreenLoop() {
        if (this.startScreenMusic.paused) {
            this.playStartScreenLoop();
            return true;
        }

        this.startScreenMusic.pause();
        return false;
    }

    /**
     * Checks whether the background music is playing.
     *
     * @returns {boolean}
     */
    isStartScreenLoopPlaying() {
        return !this.startScreenMusic.paused;
    }

    /**
     * Plays the losing sound.
     *
     * @returns {void}
     */
    playLoseEndScreenSound() {
        this.endScreenLoseSound.loop = false;

        this.playSound(
            this.endScreenLoseSound
        );
    }

    /**
     * Plays the winning sound.
     *
     * @returns {void}
     */
    playWinEndScreenSound() {
        this.endScreenWinSound.loop = false;

        this.playSound(
            this.endScreenWinSound
        );
    }
}

const gameSounds = new GamingSounds();
