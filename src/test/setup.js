import '@testing-library/jest-dom';

// jsdom >= 17 defines `window.ontouchstart` (as null), which makes the app's
// `'ontouchstart' in window` check classify the test environment as a touch
// device and disable hover. The hover tests describe desktop-browser behaviour,
// so present jsdom as a non-touch device.
if ('ontouchstart' in window) {
    delete window.ontouchstart;
}
