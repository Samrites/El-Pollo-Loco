let canvas;
let world;
let keyboard = new Keyboard();
let rotateOverlayMediaQuery;

/**
 * Initializes the game.
 *
 * @returns {void}
 */
function init() {
  canvas = document.getElementById("canvas");
  world = new World(canvas, keyboard);

  bindStartButton();
  bindPlayAgainButton();
  bindMusicToggleButton();
  bindEndButton();
  bindFullscreenButton();
  bindMobileControls();
  bindPauseHandlers();
  bindInfoNavigationPause();
}

/**
 * Binds the start button.
 *
 * @returns {void}
 */
function bindStartButton() {
    const btn = document.getElementById("start-button");
    const startScreen = document.getElementById("startScreen");
    if (!btn) {return;}
    btn.addEventListener("click",() => {if (startScreen) {startScreen.classList.add("d-none");} setGameUiState(true);world.startGame();});
}


/**
 * Updates the page UI for menu and gameplay states.
 *
 * @param {boolean} isRunning Whether the game is running.
 * @returns {void}
 */
function setGameUiState(isRunning) {
  document.body.classList.toggle(
    "game-running",
    isRunning
  );
}

/**
 * Binds the music toggle button.
 *
 * @returns {void}
 */
function bindMusicToggleButton() {
    const btn = document.getElementById( "music-toggle-button");
    if (!btn) {return;}
    btn.style.display = "block";
    updateMuteButtonText(btn);
    window.addEventListener("resize",() => {updateMuteButtonText(btn);});
    btn.addEventListener("click",() => {const isMuted = gameSounds.toggleMute();if (!isMuted && !world.gameEnded && !world.isPaused) {if (world.gameStarted) {gameSounds.playGameplayBackgroundLoop();} else {gameSounds.playStartScreenLoop();}} updateMuteButtonText(btn);});
}

/**
 * Updates the sound button text.
 *
 * @param {HTMLElement} btn Sound button.
 * @returns {void}
 */
function updateMuteButtonText(btn) {
    const isMuted = gameSounds.isMuted();
    const isMobileLayout = window.matchMedia( "(max-width: 1366px) and (pointer: coarse)").matches;
    btn.textContent = isMobileLayout ?isMuted ? "🔇": "🔊":isMuted ? "Sound: Off": "Sound: On";
    btn.classList.toggle( "is-muted",isMuted);
    btn.setAttribute( "aria-label",isMuted ? "Sound off": "Sound on");
    btn.setAttribute( "title",isMuted ? "Sound off": "Sound on");
}

/**
 * Binds the back-to-menu button.
 *
 * @returns {void}
 */
function bindEndButton() {
  const btn = document.getElementById(
    "end-button"
  );

  if (!btn) {
    return;
  }

  btn.addEventListener("click", () => {
    setGameUiState(false);
    world.restartGame();
  });
}

/**
 * Binds the play-again button.
 *
 * @returns {void}
 */
function bindPlayAgainButton() {
  const btn = document.getElementById(
    "play-again-button"
  );

  if (!btn) {
    return;
  }

  btn.addEventListener("click", () => {
    setGameUiState(true);
    world.restartGame(true);
  });
}

/**
 * Binds the fullscreen button.
 *
 * @returns {void}
 */
function bindFullscreenButton() {
    const btn = document.getElementById( "fullscreen-button");
    const area = document.getElementById( "game-area");
    if (!btn || !area) {return;}
    btn.addEventListener("click",() => {toggleFullscreen(area);});
    document.addEventListener( "fullscreenchange",() => {updateFullscreenButtonText(btn);});
}

/**
 * Toggles fullscreen mode.
 *
 * @param {HTMLElement} area Game area.
 * @returns {void}
 */
function toggleFullscreen(area) {
  if (!document.fullscreenElement) {
    area.requestFullscreen().catch(() => {
      // Fullscreen may be blocked by the browser.
    });

    return;
  }

  document.exitFullscreen().catch(() => {
    // Fullscreen exit may fail in unsupported browsers.
  });
}

/**
 * Updates the fullscreen button text.
 *
 * @param {HTMLElement} btn Fullscreen button.
 * @returns {void}
 */
function updateFullscreenButtonText(btn) {
  btn.textContent = document.fullscreenElement
    ? "Exit Fullscreen"
    : "Fullscreen";
}

/**
 * Binds all mobile controls.
 *
 * @returns {void}
 */
