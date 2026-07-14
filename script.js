let canvas;
let world;
let keyboard = new Keyboard();

const backgroundSound = new Audio(
    'audio/hintergrund-sound.mp3'
);

const winSound = new Audio(
    'audio/gewonnen-sound.mp3'
);

const gameOverSound = new Audio(
    'audio/game-over-sound.mp3'
);

backgroundSound.loop = true;
backgroundSound.volume = 0.3;
winSound.volume = 0.6;
gameOverSound.volume = 0.6;


function init() {
    canvas = document.getElementById('canvas');
    loadMuteSetting();
}


function startGame() {
    stopCurrentGame();
    resetKeyboard();
    showScreen('gameScreen');

    if (!canvas) {
        canvas = document.getElementById('canvas');
    }

    world = new World(canvas, keyboard);

    backgroundSound.currentTime = 0;
    playSound(backgroundSound);
}


function restartGame() {
    startGame();
}


function goHome() {
    stopCurrentGame();
    showScreen('startScreen');
}


function stopCurrentGame() {
    stopBackgroundSound();
    stopEndSounds();
    resetKeyboard();

    if (!world) {
        return;
    }

    if (typeof world.stop === 'function') {
        world.stop();
    }

    world = null;
}


function stopBackgroundSound() {
    backgroundSound.pause();
    backgroundSound.currentTime = 0;
}


function stopEndSounds() {
    stopSound(winSound);
    stopSound(gameOverSound);
}


function stopSound(sound) {
    sound.pause();
    sound.currentTime = 0;
}


function playSound(sound) {
    sound.play().catch(() => {
        // Browser erlauben Sounds teilweise erst nach einem Klick.
    });
}


function showScreen(id) {
    const screenIds = [
        'startScreen',
        'gameScreen',
        'endScreen'
    ];

    screenIds.forEach((screenId) => {
        hideScreen(screenId);
    });

    const activeScreen = document.getElementById(id);

    if (activeScreen) {
        activeScreen.classList.remove('d-none');
    }
}


function hideScreen(id) {
    const screen = document.getElementById(id);

    if (screen) {
        screen.classList.add('d-none');
    }
}


function showEndScreen(won) {
    stopBackgroundSound();
    resetKeyboard();
    stopEndSounds();

    const endTitle = document.getElementById('endTitle');

    if (!endTitle) {
        return;
    }

    if (won) {
        showWinScreen(endTitle);
    } else {
        showGameOverScreen(endTitle);
    }

    showScreen('endScreen');
}


function showWinScreen(endTitle) {
    endTitle.innerHTML = `
        <img
            src="img/You won, you lost/You won A.png"
            alt="You Won"
        >
    `;

    playSound(winSound);
}


function showGameOverScreen(endTitle) {
    endTitle.innerHTML = `
        <img
            src="img/You won, you lost/Game Over.png"
            alt="Game Over"
        >
    `;

    playSound(gameOverSound);
}


function openInstructions() {
    const instructions =
        document.getElementById('instructions');

    if (instructions) {
        instructions.classList.remove('d-none');
    }
}


function closeInstructions() {
    const instructions =
        document.getElementById('instructions');

    if (instructions) {
        instructions.classList.add('d-none');
    }
}


function toggleMute() {
    const muted = !backgroundSound.muted;

    setAllSoundsMuted(muted);
    saveMuteSetting(muted);
    updateMuteButtons();
}


function saveMuteSetting(muted) {
    localStorage.setItem(
        'muted',
        muted.toString()
    );
}


function loadMuteSetting() {
    const muted =
        localStorage.getItem('muted') === 'true';

    setAllSoundsMuted(muted);
    updateMuteButtons();
}


function setAllSoundsMuted(muted) {
    backgroundSound.muted = muted;
    winSound.muted = muted;
    gameOverSound.muted = muted;
}


function updateMuteButtons() {
    updateMenuMuteButton();
    updateGameMuteButton();
}


function updateMenuMuteButton() {
    const menuButton =
        document.getElementById('muteButton');

    if (!menuButton) {
        return;
    }

    menuButton.innerText = backgroundSound.muted
        ? 'Sound an'
        : 'Sound aus';
}


function updateGameMuteButton() {
    const gameButton =
        document.getElementById('gameMuteButton');

    if (!gameButton) {
        return;
    }

    gameButton.innerText = backgroundSound.muted
        ? '🔇'
        : '🔊';
}


function toggleFullscreen() {
    const gameWrapper =
        document.querySelector('.game-wrapper');

    if (!gameWrapper) {
        return;
    }

    if (!document.fullscreenElement) {
        openFullscreen(gameWrapper);
    } else {
        document.exitFullscreen();
    }
}


function openFullscreen(element) {
    element.requestFullscreen().catch(() => {
        // Vollbild ist nicht in jedem Browser verfügbar.
    });
}


function resetKeyboard() {
    keyboard.RIGHT = false;
    keyboard.LEFT = false;
    keyboard.UP = false;
    keyboard.DOWN = false;
    keyboard.SPACE = false;
    keyboard.D = false;
}


function handleKeyDown(event) {
    setKeyboardState(event.code, true);

    if (event.code === 'Space') {
        event.preventDefault();
    }
}


function handleKeyUp(event) {
    setKeyboardState(event.code, false);
}


function setKeyboardState(code, pressed) {
    if (code === 'ArrowRight') {
        keyboard.RIGHT = pressed;
    }

    if (code === 'ArrowLeft') {
        keyboard.LEFT = pressed;
    }

    if (code === 'ArrowUp') {
        keyboard.UP = pressed;
    }

    if (code === 'ArrowDown') {
        keyboard.DOWN = pressed;
    }

    if (code === 'Space') {
        keyboard.SPACE = pressed;
    }

    if (code === 'KeyD') {
        keyboard.D = pressed;
    }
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