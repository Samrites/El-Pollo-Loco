/**
 * Binds all mobile control buttons.
 *
 * @returns {void}
 */
function bindMobileControls() {
    bindHold(document.getElementById("btn-left"), "LEFT");
    bindHold(document.getElementById("btn-right"), "RIGHT");
    bindHold(document.getElementById("btn-jump"), "UP");
    bindHold(document.getElementById("btn-throw"), "D");
}

/**
 * Binds touch and mouse events to a control button.
 *
 * @param {HTMLElement|null} button Control button.
 * @param {string} key Keyboard property.
 * @returns {void}
 */
function bindHold(button, key) {
    if (!button) return;
    button.addEventListener("contextmenu", preventDefaultEvent);
    bindTouchControls(button, key);
    bindMouseControls(button, key);
}

/**
 * Prevents the default browser action.
 *
 * @param {Event} event Browser event.
 * @returns {void}
 */
function preventDefaultEvent(event) {
    if (event.cancelable) event.preventDefault();
}

/**
 * Binds touch controls to a button.
 *
 * @param {HTMLElement} button Control button.
 * @param {string} key Keyboard property.
 * @returns {void}
 */
function bindTouchControls(button, key) {
    bindTouchEvent(button, key, "touchstart", true);
    bindTouchEvent(button, key, "touchend", false);
    bindTouchEvent(button, key, "touchcancel", false);
}

/**
 * Binds one touch event to a button.
 *
 * @param {HTMLElement} button Control button.
 * @param {string} key Keyboard property.
 * @param {string} eventName Browser event name.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function bindTouchEvent(button, key, eventName, isPressed) {
    button.addEventListener(eventName, (event) => {
        setTouchKeyState(event, button, key, isPressed);
    }, { passive: false });
}

/**
 * Sets a touch-control key state.
 *
 * @param {TouchEvent} event Touch event.
 * @param {HTMLElement} button Control button.
 * @param {string} key Keyboard property.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function setTouchKeyState(event, button, key, isPressed) {
    preventDefaultEvent(event);
    if (isInputBlocked(isPressed)) return;
    updateControlState(button, key, isPressed);
}

/**
 * Binds mouse controls to a button.
 *
 * @param {HTMLElement} button Control button.
 * @param {string} key Keyboard property.
 * @returns {void}
 */
function bindMouseControls(button, key) {
    bindMouseEvent(button, key, "mousedown", true);
    bindMouseEvent(button, key, "mouseup", false);
    bindMouseEvent(button, key, "mouseleave", false);
}

/**
 * Binds one mouse event to a button.
 *
 * @param {HTMLElement} button Control button.
 * @param {string} key Keyboard property.
 * @param {string} eventName Browser event name.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function bindMouseEvent(button, key, eventName, isPressed) {
    button.addEventListener(eventName, () => {
        setMouseKeyState(button, key, isPressed);
    });
}

/**
 * Sets a mouse-control key state.
 *
 * @param {HTMLElement} button Control button.
 * @param {string} key Keyboard property.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function setMouseKeyState(button, key, isPressed) {
    if (isInputBlocked(isPressed)) return;
    updateControlState(button, key, isPressed);
}

/**
 * Checks whether a pressed input must be ignored.
 *
 * @param {boolean} isPressed Pressed state.
 * @returns {boolean}
 */
function isInputBlocked(isPressed) {
    return Boolean(world?.isPaused && isPressed);
}

/**
 * Updates visual and keyboard control state.
 *
 * @param {HTMLElement} button Control button.
 * @param {string} key Keyboard property.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function updateControlState(button, key, isPressed) {
    setButtonPressed(button, isPressed);
    keyboard[key] = isPressed;
    wakeCharacterOnInput(isPressed);
}

/**
 * Sets the visual pressed state of a button.
 *
 * @param {HTMLElement} button Control button.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function setButtonPressed(button, isPressed) {
    if (!button) return;
    button.classList.toggle("is-pressed", isPressed);
}

/**
 * Handles a keyboard press or release.
 *
 * @param {KeyboardEvent} event Keyboard event.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function handleKeyboardEvent(event, isPressed) {
    preventGameKeyDefault(event);
    setKeyboardState(event.key, isPressed);
}

window.addEventListener("keydown", (event) => handleKeyboardEvent(event, true));
window.addEventListener("keyup", (event) => handleKeyboardEvent(event, false));

/**
 * Prevents scrolling when game control keys are used.
 *
 * @param {KeyboardEvent} event Keyboard event.
 * @returns {void}
 */
function preventGameKeyDefault(event) {
    const gameKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "d", "D"];
    if (gameKeys.includes(event.key)) preventDefaultEvent(event);
}

/**
 * Sets the keyboard state for a game key.
 *
 * @param {string} key Pressed key.
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function setKeyboardState(key, isPressed) {
    if (isInputBlocked(isPressed)) return;
    const mappedKey = getMappedGameKey(key);
    if (!mappedKey) return;
    keyboard[mappedKey] = isPressed;
    wakeCharacterOnInput(isPressed);
}

/**
 * Returns the keyboard property for a browser key.
 *
 * @param {string} key Browser key.
 * @returns {string|undefined}
 */
function getMappedGameKey(key) {
    const normalizedKey = key.length === 1 ? key.toLowerCase() : key;
    const keyMap = {
        ArrowLeft: "LEFT", ArrowRight: "RIGHT", ArrowUp: "UP",
        ArrowDown: "DOWN", " ": "SPACE", d: "D"
    };
    return keyMap[normalizedKey];
}

/**
 * Wakes the character when an action starts.
 *
 * @param {boolean} isPressed Pressed state.
 * @returns {void}
 */
function wakeCharacterOnInput(isPressed) {
    if (!isPressed) return;
    world?.character?.resetIdleTimer?.();
}
