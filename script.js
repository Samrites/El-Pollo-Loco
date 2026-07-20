let canvas;
let world;
let gameStartFrame = null;

const keyboard = new Keyboard();

const backgroundSound = new Audio(
    'audio/hintergrund-sound.mp3'
);

const winSound = new Audio(
    'audio/gewonnen-sound.mp3'
);

const gameOverSound = new Audio(
    'audio/game-over-sound.mp3'
);

const bottleThrowSound = new Audio(
    'audio/flaschenwurfel-sound.mp3'
);

backgroundSound.loop = true;

backgroundSound.volume = 0.15;
winSound.volume = 0.25;
gameOverSound.volume = 0.25;
bottleThrowSound.volume = 0.15;


/**
 * Initialisiert die Seite und die Steuerung.
 *
 * @returns {void}
 */
function init() {
    canvas = document.getElementById(
        'canvas'
    );

    loadMuteSetting();
    updateMuteButtons();
    bindMobileControls();
}


/**
 * Startet ein neues Spiel.
 *
 * @returns {void}
 */
function startGame() {
    stopCurrentGame();
    closeInstructions();
    resetKeyboard();

    canvas = document.getElementById(
        'canvas'
    );

    if (!canvas) {
        console.error(
            'Canvas wurde nicht gefunden.'
        );
        return;
    }

    world = new World(
        canvas,
        keyboard
    );

    prepareGameScreen();
}


/**
 * Bereitet den Spielscreen vor.
 *
 * @returns {void}
 */
function prepareGameScreen() {
    gameStartFrame =
        requestAnimationFrame(() => {
            gameStartFrame =
                requestAnimationFrame(() => {
                    revealGameScreen();
                });
        });
}


/**
 * Zeigt den vorbereiteten Spielscreen.
 *
 * @returns {void}
 */
function revealGameScreen() {
    if (!world) {
        return;
    }

    gameStartFrame = null;

    document.body.classList.add(
        'game-started'
    );

    showScreen('gameScreen');
    startBackgroundSound();
}


/**
 * Startet das Spiel vom Endscreen neu.
 *
 * @returns {void}
 */
function restartGame() {
    startGame();
}


/**
 * Beendet das Spiel und zeigt das Startmenü.
 *
 * @returns {void}
 */
function goHome() {
    stopCurrentGame();
    closeInstructions();

    document.body.classList.remove(
        'game-started'
    );

    showScreen('startScreen');

    if (isFullscreenActive()) {
        closeFullscreen();
    }
}


/**
 * Stoppt die aktuell laufende Spielwelt.
 *
 * @returns {void}
 */
function stopCurrentGame() {
    cancelPendingGameStart();
    stopBackgroundSound();
    stopEndSounds();
    stopSound(bottleThrowSound);
    resetKeyboard();

    if (!world) {
        return;
    }

    if (typeof world.stop === 'function') {
        world.stop();
    }

    world = null;
}


/**
 * Beendet einen noch wartenden Spielstart.
 *
 * @returns {void}
 */
function cancelPendingGameStart() {
    if (gameStartFrame === null) {
        return;
    }

    cancelAnimationFrame(gameStartFrame);
    gameStartFrame = null;
}


/**
 * Startet die Hintergrundmusik.
 *
 * @returns {void}
 */
function startBackgroundSound() {
    if (backgroundSound.muted) {
        return;
    }

    playSound(backgroundSound);
}


/**
 * Stoppt die Hintergrundmusik.
 *
 * @returns {void}
 */
function stopBackgroundSound() {
    stopSound(backgroundSound);
}


/**
 * Stoppt Gewinn- und Game-over-Sound.
 *
 * @returns {void}
 */
function stopEndSounds() {
    stopSound(winSound);
    stopSound(gameOverSound);
}


/**
 * Stoppt einen Sound und setzt ihn zurück.
 *
 * @param {HTMLAudioElement} sound
 * @returns {void}
 */
function stopSound(sound) {
    if (!sound) {
        return;
    }

    sound.pause();
    sound.currentTime = 0;
}


/**
 * Spielt einen Sound von Anfang an ab.
 *
 * @param {HTMLAudioElement} sound
 * @returns {void}
 */
function playSound(sound) {
    if (!sound || sound.muted) {
        return;
    }

    sound.currentTime = 0;

    const playPromise = sound.play();

    if (
        playPromise &&
        typeof playPromise.catch ===
        'function'
    ) {
        playPromise.catch((error) => {
            console.warn(
                'Sound konnte nicht abgespielt werden:',
                error
            );
        });
    }
}


/**
 * Spielt den Flaschenwurf-Sound ab.
 *
 * @returns {void}
 */
function playBottleThrowSound() {
    playSound(bottleThrowSound);
}


/**
 * Zeigt ausschließlich den ausgewählten Screen.
 *
 * @param {string} id
 * @returns {void}
 */
function showScreen(id) {
    const screenIds = [
        'startScreen',
        'gameScreen',
        'endScreen'
    ];

    screenIds.forEach((screenId) => {
        hideScreen(screenId);
    });

    const activeScreen =
        document.getElementById(id);

    if (!activeScreen) {
        console.error(
            `Screen "${id}" wurde nicht gefunden.`
        );
        return;
    }

    activeScreen.classList.remove(
        'd-none'
    );
}


/**
 * Blendet einen Screen aus.
 *
 * @param {string} id
 * @returns {void}
 */
function hideScreen(id) {
    const screen =
        document.getElementById(id);

    if (screen) {
        screen.classList.add('d-none');
    }
}


/**
 * Zeigt den Gewinn- oder Game-over-Screen.
 *
 * @param {boolean} won
 * @returns {void}
 */
function showEndScreen(won) {
    stopBackgroundSound();
    stopEndSounds();
    resetKeyboard();

    const endScreen =
        document.getElementById(
            'endScreen'
        );

    const endTitle =
        document.getElementById(
            'endTitle'
        );

    if (!endScreen || !endTitle) {
        console.error(
            'Der Endscreen wurde nicht gefunden.'
        );
        return;
    }

    resetEndScreenClasses(endScreen);

    if (won) {
        endScreen.classList.add(
            'win-screen'
        );

        showWinScreen(endTitle);
    } else {
        endScreen.classList.add(
            'loss-screen'
        );

        showGameOverScreen(endTitle);
    }

    showScreen('endScreen');
}


/**
 * Entfernt vorherige Endscreen-Klassen.
 *
 * @param {HTMLElement} endScreen
 * @returns {void}
 */
function resetEndScreenClasses(endScreen) {
    endScreen.classList.remove(
        'win-screen',
        'loss-screen'
    );
}


/**
 * Zeigt den Gewinnscreen.
 *
 * @param {HTMLElement} endTitle
 * @returns {void}
 */
function showWinScreen(endTitle) {
    endTitle.innerHTML = `
        <img
            src="img/You won, you lost/You won A.png"
            alt="You Won"
        >
    `;

    playSound(winSound);
}


/**
 * Zeigt den Game-over-Screen.
 *
 * @param {HTMLElement} endTitle
 * @returns {void}
 */
function showGameOverScreen(endTitle) {
    endTitle.innerHTML = `
        <img
            src="img/You won, you lost/Game Over.png"
            alt="Game Over"
        >
    `;

    playSound(gameOverSound);
}


/**
 * Öffnet die Spielanleitung.
 *
 * @returns {void}
 */
function openInstructions() {
    const instructions =
        document.getElementById(
            'instructions'
        );

    if (!instructions) {
        console.error(
            'Das Element "instructions" wurde nicht gefunden.'
        );
        return;
    }

    resetKeyboard();

    instructions.classList.remove(
        'd-none'
    );
}


/**
 * Schließt die Spielanleitung.
 *
 * @returns {void}
 */
function closeInstructions() {
    const instructions =
        document.getElementById(
            'instructions'
        );

    if (instructions) {
        instructions.classList.add(
            'd-none'
        );
    }
}


/**
 * Schaltet alle Sounds ein oder aus.
 *
 * @returns {void}
 */
function toggleMute() {
    const muted =
        !backgroundSound.muted;

    setAllSoundsMuted(muted);
    saveMuteSetting(muted);
    updateMuteButtons();

    if (muted) {
        stopAllSounds();
        return;
    }

    if (
        world &&
        !world.gameEnded
    ) {
        startBackgroundSound();
    }
}


/**
 * Stoppt alle vorhandenen Sounds.
 *
 * @returns {void}
 */
function stopAllSounds() {
    stopBackgroundSound();
    stopEndSounds();
    stopSound(bottleThrowSound);
}


/**
 * Speichert die Sound-Einstellung.
 *
 * @param {boolean} muted
 * @returns {void}
 */
function saveMuteSetting(muted) {
    localStorage.setItem(
        'muted',
        muted.toString()
    );
}


/**
 * Lädt die gespeicherte Sound-Einstellung.
 *
 * @returns {void}
 */
function loadMuteSetting() {
    const muted =
        localStorage.getItem('muted') ===
        'true';

    setAllSoundsMuted(muted);
}


/**
 * Schaltet alle Sounds stumm oder hörbar.
 *
 * @param {boolean} muted
 * @returns {void}
 */
function setAllSoundsMuted(muted) {
    backgroundSound.muted = muted;
    winSound.muted = muted;
    gameOverSound.muted = muted;
    bottleThrowSound.muted = muted;
}


/**
 * Aktualisiert beide Soundbuttons.
 *
 * @returns {void}
 */
function updateMuteButtons() {
    updateMenuMuteButton();
    updateGameMuteButton();
}


/**
 * Aktualisiert den Soundbutton im Startmenü.
 *
 * @returns {void}
 */
function updateMenuMuteButton() {
    const menuButton =
        document.getElementById(
            'muteButton'
        );

    if (!menuButton) {
        return;
    }

    menuButton.innerText =
        backgroundSound.muted
            ? 'Sound an'
            : 'Sound aus';
}


/**
 * Aktualisiert den Soundbutton im Spiel.
 *
 * @returns {void}
 */
function updateGameMuteButton() {
    const gameButton =
        document.getElementById(
            'gameMuteButton'
        );

    if (!gameButton) {
        return;
    }

    gameButton.innerText =
        backgroundSound.muted
            ? '🔇'
            : '🔊';

    gameButton.setAttribute(
        'aria-label',
        backgroundSound.muted
            ? 'Sound einschalten'
            : 'Sound ausschalten'
    );
}


/**
 * Öffnet oder beendet den Vollbildmodus.
 *
 * @returns {void}
 */
function toggleFullscreen() {
    const gameWrapper =
        document.querySelector(
            '.game-wrapper'
        );

    if (!gameWrapper) {
        console.error(
            'Das Element ".game-wrapper" wurde nicht gefunden.'
        );
        return;
    }

    if (isFullscreenActive()) {
        closeFullscreen();
    } else {
        openFullscreen(gameWrapper);
    }
}


/**
 * Prüft, ob Vollbild aktiv ist.
 *
 * @returns {boolean}
 */
function isFullscreenActive() {
    return Boolean(
        document.fullscreenElement ||
        document.webkitFullscreenElement
    );
}


/**
 * Öffnet ein Element im Vollbildmodus.
 *
 * @param {HTMLElement} element
 * @returns {void}
 */
function openFullscreen(element) {
    const requestFullscreen =
        element.requestFullscreen ||
        element.webkitRequestFullscreen;

    if (!requestFullscreen) {
        console.error(
            'Der Browser unterstützt keinen Vollbildmodus.'
        );
        return;
    }

    handleFullscreenPromise(
        requestFullscreen.call(element)
    );
}


/**
 * Beendet den Vollbildmodus.
 *
 * @returns {void}
 */
function closeFullscreen() {
    const exitFullscreen =
        document.exitFullscreen ||
        document.webkitExitFullscreen;

    if (!exitFullscreen) {
        return;
    }

    handleFullscreenPromise(
        exitFullscreen.call(document)
    );
}


/**
 * Behandelt mögliche Vollbildfehler.
 *
 * @param {Promise|undefined} promise
 * @returns {void}
 */
function handleFullscreenPromise(promise) {
    if (
        !promise ||
        typeof promise.catch !== 'function'
    ) {
        return;
    }

    promise.catch((error) => {
        console.warn(
            'Vollbildaktion konnte nicht ausgeführt werden:',
            error
        );
    });
}


/**
 * Setzt alle Spieltasten zurück.
 *
 * @returns {void}
 */
function resetKeyboard() {
    keyboard.RIGHT = false;
    keyboard.LEFT = false;
    keyboard.UP = false;
    keyboard.DOWN = false;
    keyboard.SPACE = false;
    keyboard.D = false;
}


/**
 * Verarbeitet gedrückte Tasten.
 *
 * @param {KeyboardEvent} event
 * @returns {void}
 */
function handleKeyDown(event) {
    setKeyboardState(
        event.code,
        true
    );

    preventGameKeyDefault(event);
}


/**
 * Verarbeitet losgelassene Tasten.
 *
 * @param {KeyboardEvent} event
 * @returns {void}
 */
function handleKeyUp(event) {
    setKeyboardState(
        event.code,
        false
    );

    preventGameKeyDefault(event);
}


/**
 * Verhindert das Standardverhalten von Spieltasten.
 *
 * @param {KeyboardEvent} event
 * @returns {void}
 */
function preventGameKeyDefault(event) {
    if (isGameControlKey(event.code)) {
        event.preventDefault();
    }
}


/**
 * Prüft, ob eine Taste zur Spielsteuerung gehört.
 *
 * @param {string} code
 * @returns {boolean}
 */
function isGameControlKey(code) {
    return [
        'ArrowRight',
        'ArrowLeft',
        'ArrowUp',
        'ArrowDown',
        'Space',
        'KeyD'
    ].includes(code);
}


/**
 * Aktualisiert den Zustand einer Spieltaste.
 *
 * @param {string} code
 * @param {boolean} pressed
 * @returns {void}
 */
function setKeyboardState(
    code,
    pressed
) {
    const keyMap = {
        ArrowRight: 'RIGHT',
        ArrowLeft: 'LEFT',
        ArrowUp: 'UP',
        ArrowDown: 'DOWN',
        Space: 'SPACE',
        KeyD: 'D'
    };

    const keyboardKey =
        keyMap[code];

    if (keyboardKey) {
        keyboard[keyboardKey] =
            pressed;
    }
}


/**
 * Verhindert das Kontextmenü im Spiel.
 *
 * @param {MouseEvent} event
 * @returns {void}
 */
function preventGameContextMenu(event) {
    if (
        !(event.target instanceof Element)
    ) {
        return;
    }

    const gameElement =
        event.target.closest(
            'canvas, .mobile-buttons'
        );

    if (gameElement) {
        event.preventDefault();
    }
}


/**
 * Setzt beim Verlassen des Tabs alle Tasten zurück.
 *
 * @returns {void}
 */
function handleVisibilityChange() {
    if (document.hidden) {
        resetKeyboard();
    }
}


/**
 * Setzt den Zustand einer mobilen Taste.
 *
 * @param {string} key
 * @param {boolean} pressed
 * @returns {void}
 */
function setMobileKey(key, pressed) {
    if (!(key in keyboard)) {
        return;
    }

    keyboard[key] = pressed;
}


/**
 * Verbindet einen mobilen Steuerungsbutton.
 *
 * @param {string} buttonId
 * @param {string} key
 * @returns {void}
 */
function bindMobileButton(
    buttonId,
    key
) {
    const button =
        document.getElementById(
            buttonId
        );

    if (!button) {
        return;
    }

    bindMobileTouchEvents(
        button,
        key
    );

    bindMobileMouseEvents(
        button,
        key
    );
}


/**
 * Verbindet Touch-Ereignisse eines Buttons.
 *
 * @param {HTMLElement} button
 * @param {string} key
 * @returns {void}
 */
function bindMobileTouchEvents(
    button,
    key
) {
    button.addEventListener(
        'touchstart',
        (event) => {
            setTouchButtonState(
                event,
                key,
                true
            );
        },
        { passive: false }
    );

    button.addEventListener(
        'touchend',
        (event) => {
            setTouchButtonState(
                event,
                key,
                false
            );
        },
        { passive: false }
    );

    button.addEventListener(
        'touchcancel',
        () => {
            setMobileKey(key, false);
        }
    );
}


/**
 * Setzt eine Touch-Taste.
 *
 * @param {TouchEvent} event
 * @param {string} key
 * @param {boolean} pressed
 * @returns {void}
 */
function setTouchButtonState(
    event,
    key,
    pressed
) {
    if (event.cancelable) {
        event.preventDefault();
    }

    setMobileKey(key, pressed);
}


/**
 * Verbindet Maus-Ereignisse eines Buttons.
 *
 * @param {HTMLElement} button
 * @param {string} key
 * @returns {void}
 */
function bindMobileMouseEvents(
    button,
    key
) {
    button.addEventListener(
        'mousedown',
        () => setMobileKey(key, true)
    );

    button.addEventListener(
        'mouseup',
        () => setMobileKey(key, false)
    );

    button.addEventListener(
        'mouseleave',
        () => setMobileKey(key, false)
    );
}


/**
 * Aktiviert alle mobilen Steuerungstasten.
 *
 * @returns {void}
 */
function bindMobileControls() {
    bindMobileButton(
        'btn-left',
        'LEFT'
    );

    bindMobileButton(
        'btn-right',
        'RIGHT'
    );

    bindMobileButton(
        'btn-jump',
        'SPACE'
    );

    bindMobileButton(
        'btn-throw',
        'D'
    );
}


window.addEventListener(
    'keydown',
    handleKeyDown
);

window.addEventListener(
    'keyup',
    handleKeyUp
);

window.addEventListener(
    'blur',
    resetKeyboard
);

window.addEventListener(
    'contextmenu',
    preventGameContextMenu
);

document.addEventListener(
    'visibilitychange',
    handleVisibilityChange
);

document.addEventListener(
    'DOMContentLoaded',
    init
);