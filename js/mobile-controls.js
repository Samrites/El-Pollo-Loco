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
