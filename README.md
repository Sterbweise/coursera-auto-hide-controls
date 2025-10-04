# Coursera Auto Hide Controls

A small **userscript** that automatically hides the Coursera video controls **and the mouse cursor** after 1 second of inactivity.  
It works in **fullscreen mode** and even when navigating between videos — without requiring a page reload.


## Features

- Auto-hide video controls after 1 second of inactivity  
- Auto-hide mouse cursor on the video player  
- Works across videos (detects dynamic player changes)  
- Fullscreen compatible  
- Lightweight and dependency-free


## Installation

1. Install a userscript manager:
   - [Violentmonkey](https://violentmonkey.github.io/)
   - or [Tampermonkey](https://www.tampermonkey.net/)

2. Create a new script and paste the content of:
   [`coursera-auto-hide.user.js`](coursera-auto-hide.user.js)

3. Save and enable the script.

4. Open any Coursera course video — the controls and cursor will fade out automatically after a second of inactivity.


## How it works

The script:
- Detects Coursera’s video player (`[data-vjs-player="true"]`)
- Adds event listeners for mouse and keyboard activity
- Uses a `MutationObserver` to detect new players when switching videos
- Applies CSS changes to hide both the control bar and cursor


## Compatibility

- Works on all modern browsers (Chrome, Edge, Firefox)
- Compatible with both **Violentmonkey** and **Tampermonkey**
- Tested on Coursera as of 2025

---

Developed with ❤️ by [Sterbweise](https://github.com/Sterbweise)
