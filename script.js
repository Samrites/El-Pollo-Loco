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
  const startScreen =
    document.getElementById("startScreen");

  if (!btn) {
    return;
  }

  btn.addEventListener("click", () => {
    if (startScreen) {
      startScreen.classList.add("d-none");
    }

    world.startGame();
  });
}

/**
 * Binds the music toggle button.
 *
 * @returns {void}
 */
function bindMusicToggleButton() {
  const btn = document.getElementById(
    "music-toggle-button"
  );

  if (!btn) {
    return;
  }

  btn.style.display = "block";
  updateMuteButtonText(btn);

  window.addEventListener("resize", () => {
    updateMuteButtonText(btn);
  });

  btn.addEventListener("click", () => {
    const isMuted = gameSounds.toggleMute();

    if (
      !isMuted &&
      !world.gameEnded &&
      !world.isPaused
    ) {
      if (world.gameStarted) {
        gameSounds.playGameplayBackgroundLoop();
      } else {
        gameSounds.playStartScreenLoop();
      }
    }

    updateMuteButtonText(btn);
  });
}

/**
 * Updates the sound button text.
 *
 * @param {HTMLElement} btn Sound button.
 * @returns {void}
 */
function updateMuteButtonText(btn) {
  const isMuted = gameSounds.isMuted();

  const isMobileLayout = window.matchMedia(
    "(max-width: 1366px) and (pointer: coarse)"
  ).matches;

  btn.textContent = isMobileLayout
    ? ""
    : isMuted
      ? "Sound: Off"
      : "Sound: On";

  btn.classList.toggle(
    "is-muted",
    isMuted
  );

  btn.setAttribute(
    "aria-label",
    isMuted ? "Sound off" : "Sound on"
  );

  btn.setAttribute(
    "title",
    isMuted ? "Sound off" : "Sound on"
  );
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
    world.restartGame(true);
  });
}

/**
 * Binds the fullscreen button.
 *
 * @returns {void}
 */
function bindFullscreenButton() {
  const btn = document.getElementById(
    "fullscreen-button"
  );

  const area = document.getElementById(
    "game-area"
  );

  if (!btn || !area) {
    return;
  }

  btn.addEventListener("click", () => {
    toggleFullscreen(area);
  });

  document.addEventListener(
    "fullscreenchange",
    () => {
      updateFullscreenButtonText(btn);
    }
  );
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
function bindMobileControls() {
  const left =
    document.getElementById("btn-left");

  const right =
    document.getElementById("btn-right");

  const jump =
    document.getElementById("btn-jump");

  const throwBtn =
    document.getElementById("btn-throw");

  bindHold(left, "LEFT");
  bindHold(right, "RIGHT");
  bindHold(jump, "UP");
  bindHold(throwBtn, "D");
}

/**
 * Binds touch and mouse events to a control button.
 *
 * @param {HTMLElement|null} btn Control button.
 * @param {string} key Keyboard property.
 * @returns {void}
 */
function bindHold(btn, key) {
  if (!btn) {
    return;
  }

  btn.addEventListener(
    "contextmenu",
    preventDefaultEvent
  );

  bindTouchControls(btn, key);
  bindMouseControls(btn, key);
}

/**
 * Prevents the default browser action.
 *
 * @param {Event} event Browser event.
 * @returns {void}
 */
function preventDefaultEvent(event) {
  if (event.cancelable) {
    event.preventDefault();
  }
}

/**
 * Binds touch controls.
 *
 * @param {HTMLElement} btn Control button.
 * @param {string} key Keyboard property.
 * @returns {void}
 */
function bindTouchControls(btn, key) {
  btn.addEventListener(
    "touchstart",
    (event) => {
      setTouchKeyState(
        event,
        btn,
        key,
        true
      );
    },
    { passive: false }
  );

  btn.addEventListener(
    "touchend",
    (event) => {
      setTouchKeyState(
        event,
        btn,
        key,
        false
      );
    },
    { passive: false }
  );

  btn.addEventListener(
    "touchcancel",
    (event) => {
      setTouchKeyState(
        event,
        btn,
        key,
        false
      );
    },
    { passive: false }
  );
}

/**
 * Sets a touch-control key state.
 *
 * @param {TouchEvent} event Touch event.
 * @param {HTMLElement} btn Control button.
 * @param {string} key Keyboard property.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function setTouchKeyState(
  event,
  btn,
  key,
  isPressed
) {
  if (event.cancelable) {
    event.preventDefault();
  }

  if (world?.isPaused && isPressed) {
    return;
  }

  setButtonPressed(btn, isPressed);
  keyboard[key] = isPressed;
}

/**
 * Binds mouse controls.
 *
 * @param {HTMLElement} btn Control button.
 * @param {string} key Keyboard property.
 * @returns {void}
 */
function bindMouseControls(btn, key) {
  btn.addEventListener("mousedown", () => {
    setMouseKeyState(
      btn,
      key,
      true
    );
  });

  btn.addEventListener("mouseup", () => {
    setMouseKeyState(
      btn,
      key,
      false
    );
  });

  btn.addEventListener("mouseleave", () => {
    setMouseKeyState(
      btn,
      key,
      false
    );
  });
}

/**
 * Sets a mouse-control key state.
 *
 * @param {HTMLElement} btn Control button.
 * @param {string} key Keyboard property.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function setMouseKeyState(
  btn,
  key,
  isPressed
) {
  if (world?.isPaused && isPressed) {
    return;
  }

  setButtonPressed(btn, isPressed);
  keyboard[key] = isPressed;
}

/**
 * Sets the visual pressed state of a button.
 *
 * @param {HTMLElement} btn Control button.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function setButtonPressed(btn, isPressed) {
  if (!btn) {
    return;
  }

  btn.classList.toggle(
    "is-pressed",
    isPressed
  );
}

window.addEventListener(
  "keydown",
  (event) => {
    preventGameKeyDefault(event);

    setKeyboardState(
      event.key,
      true
    );
  }
);

window.addEventListener(
  "keyup",
  (event) => {
    preventGameKeyDefault(event);

    setKeyboardState(
      event.key,
      false
    );
  }
);

/**
 * Prevents scrolling when game control keys are used.
 *
 * @param {KeyboardEvent} event Keyboard event.
 * @returns {void}
 */
function preventGameKeyDefault(event) {
  const gameKeys = [
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    " ",
    "d",
    "D"
  ];

  if (
    gameKeys.includes(event.key) &&
    event.cancelable
  ) {
    event.preventDefault();
  }
}

/**
 * Sets the keyboard state.
 *
 * Uppercase and lowercase letters are handled equally.
 *
 * @param {string} key Pressed key.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function setKeyboardState(key, isPressed) {
  if (world?.isPaused && isPressed) {
    return;
  }

  const normalizedKey =
    key.length === 1
      ? key.toLowerCase()
      : key;

  const keyMap = {
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT",
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    " ": "SPACE",
    d: "D"
  };

  const mappedKey =
    keyMap[normalizedKey];

  if (!mappedKey) {
    return;
  }

  keyboard[mappedKey] = isPressed;
}

/**
 * Binds all pause handlers.
 *
 * @returns {void}
 */
function bindPauseHandlers() {
  rotateOverlayMediaQuery =
    window.matchMedia(
      "(max-width: 1366px) and (orientation: portrait) and (pointer: coarse)"
    );

  document.addEventListener(
    "visibilitychange",
    syncPauseState
  );

  window.addEventListener(
    "focus",
    syncPauseState
  );

  window.addEventListener(
    "blur",
    syncPauseState
  );

  if (
    typeof rotateOverlayMediaQuery
      .addEventListener === "function"
  ) {
    rotateOverlayMediaQuery.addEventListener(
      "change",
      syncPauseState
    );
  } else if (
    typeof rotateOverlayMediaQuery
      .addListener === "function"
  ) {
    rotateOverlayMediaQuery.addListener(
      syncPauseState
    );
  }

  syncPauseState();
}

/**
 * Pauses the game when an information link is opened.
 *
 * @returns {void}
 */
function bindInfoNavigationPause() {
  const infoLinks =
    document.querySelectorAll(
      "#page-links a"
    );

  infoLinks.forEach((link) => {
    link.addEventListener(
      "click",
      (event) => {
        event.preventDefault();

        world.setPaused(true);

        const popup = window.open(
          link.href,
          "_blank"
        );

        if (!popup) {
          window.location.href =
            link.href;
        }
      }
    );
  });
}

/**
 * Synchronizes the pause state.
 *
 * @returns {void}
 */
function syncPauseState() {
  if (!world) {
    return;
  }

  const rotateOverlayVisible =
    Boolean(
      rotateOverlayMediaQuery?.matches
    );

  const shouldPause =
    rotateOverlayVisible ||
    document.hidden;

  world.setPaused(shouldPause);
}