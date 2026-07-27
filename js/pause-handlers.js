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