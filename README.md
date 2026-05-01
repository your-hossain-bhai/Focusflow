# FocusFlow

FocusFlow is a clean and minimal Pomodoro timer that runs as both a web app and a browser extension popup.

## Features

- 25-minute work timer and 5-minute break timer
- Start, Pause, and Reset controls
- Automatic work/break switching
- Completed session counter
- Session count persistence with `localStorage`
- Focus warning (`Stay focused!`) when you switch tabs
- Simple, mobile-friendly UI

## Project Files

- `index.html` - App layout
- `style.css` - Minimal centered styling
- `script.js` - Timer logic
- `manifest.json` - Browser extension configuration (Manifest V3)

## Run as a Web App

1. Open `index.html` in your browser.
2. Use Start/Pause/Reset to control your Pomodoro flow.

## Install as a Chrome/Edge Extension

1. Open extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this project folder (`focusflow`).
5. Click the extension icon to open FocusFlow.

## Notes

- Default cycle is `25:00` work and `05:00` break.
- Session count is saved locally in your browser.
