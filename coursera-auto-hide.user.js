// ==UserScript==
// @name         Coursera Auto Hide Controls + Cursor
// @namespace    https://coursera.org/
// @version      2.0
// @description  Automatically hides Coursera video controls and mouse cursor after 1 second of inactivity — works even when navigating between videos or in fullscreen mode.
// @match        *://*.coursera.org/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const hideDelay = 1000; // Delay before hiding (in ms)
    let hideTimeout;
    let currentPlayer;

    function hideControlsAndCursor() {
        const controls = document.querySelector('.rc-VideoControlsContainer');
        if (controls) {
            controls.style.opacity = '0';
            controls.style.pointerEvents = 'none';
            controls.style.transition = 'opacity 0.3s ease';
        }

        if (currentPlayer) {
            currentPlayer.style.cursor = 'none';
        }
    }

    function showControlsAndCursor() {
        const controls = document.querySelector('.rc-VideoControlsContainer');
        if (controls) {
            controls.style.opacity = '1';
            controls.style.pointerEvents = 'auto';
        }

        if (currentPlayer) {
            currentPlayer.style.cursor = 'default';
        }
    }

    function resetHideTimer() {
        showControlsAndCursor();
        clearTimeout(hideTimeout);
        hideTimeout = setTimeout(hideControlsAndCursor, hideDelay);
    }

    function setupPlayer(player) {
        if (!player || player === currentPlayer) return;
        currentPlayer = player;

        clearTimeout(hideTimeout);
        player.removeEventListener('mousemove', resetHideTimer);
        player.removeEventListener('click', resetHideTimer);
        player.removeEventListener('keydown', resetHideTimer);
        player.removeEventListener('play', resetHideTimer);
        player.removeEventListener('pause', resetHideTimer);

        player.addEventListener('mousemove', resetHideTimer);
        player.addEventListener('click', resetHideTimer);
        player.addEventListener('keydown', resetHideTimer);
        player.addEventListener('play', resetHideTimer);
        player.addEventListener('pause', resetHideTimer);

        hideTimeout = setTimeout(hideControlsAndCursor, hideDelay);
    }

    // Watch for new video players (Coursera loads videos dynamically)
    const observer = new MutationObserver(() => {
        const newPlayer = document.querySelector('[data-vjs-player="true"] video');
        if (newPlayer) setupPlayer(newPlayer.closest('[data-vjs-player="true"]'));
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Initial check
    const init = setInterval(() => {
        const player = document.querySelector('[data-vjs-player="true"]');
        if (player) {
            setupPlayer(player);
            clearInterval(init);
        }
    }, 1000);
})();
