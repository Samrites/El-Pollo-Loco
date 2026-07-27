/**
 * Binds all automatic pause handlers.
 *
 * @returns {void}
 */
function bindPauseHandlers() {
    rotateOverlayMediaQuery = createRotateOverlayQuery();
    bindWindowPauseEvents();
    bindRotateOverlayChange();
    syncPauseState();
}

/**
 * Creates the portrait-orientation media query.
 *
 * @returns {MediaQueryList}
 */
function createRotateOverlayQuery() {
    return window.matchMedia(
        "(max-width: 1366px) and (orientation: portrait) and (pointer: coarse)"
    );
}

/**
 * Binds window and document pause events.
 *
 * @returns {void}
 */
function bindWindowPauseEvents() {
    document.addEventListener("visibilitychange", syncPauseState);
    window.addEventListener("focus", syncPauseState);
    window.addEventListener("blur", syncPauseState);
}

/**
 * Binds the media-query change event.
 *
 * @returns {void}
 */
function bindRotateOverlayChange() {
    if (rotateOverlayMediaQuery.addEventListener) {
        rotateOverlayMediaQuery.addEventListener("change", syncPauseState);
        return;
    }
    rotateOverlayMediaQuery.addListener?.(syncPauseState);
}

/**
 * Pauses the game when an information link is opened.
 *
 * @returns {void}
 */
function bindInfoNavigationPause() {
    const infoLinks = document.querySelectorAll("#page-links a");
    infoLinks.forEach((link) => bindInfoLink(link));
}

/**
 * Binds one information link.
 *
 * @param {HTMLAnchorElement} link Information link.
 * @returns {void}
 */
function bindInfoLink(link) {
    link.addEventListener("click", (event) => openInfoLink(event, link));
}

/**
 * Opens an information page and pauses the game.
 *
 * @param {Event} event Click event.
 * @param {HTMLAnchorElement} link Information link.
 * @returns {void}
 */
function openInfoLink(event, link) {
    event.preventDefault();
    world?.setPaused(true);
    const popup = window.open(link.href, "_blank");
    if (!popup) window.location.href = link.href;
}

/**
 * Synchronizes the automatic pause state.
 *
 * @returns {void}
 */
function syncPauseState() {
    if (!world) return;
    world.setPaused(shouldPauseGame());
}

/**
 * Checks whether the game must be paused.
 *
 * @returns {boolean}
 */
function shouldPauseGame() {
    return Boolean(
        rotateOverlayMediaQuery?.matches ||
        document.hidden ||
        !document.hasFocus()
    );
}
