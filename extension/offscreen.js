// Offscreen document: service workers cannot use matchMedia, so this hidden page watches
// Chrome's light/dark mode and tells the background worker, which swaps the toolbar icon.
const media = matchMedia('(prefers-color-scheme: dark)');

function report() {
  chrome.runtime.sendMessage({ action: 'colorScheme', scheme: media.matches ? 'dark' : 'light' }, () => {
    void chrome.runtime.lastError;
  });
}

media.addEventListener('change', report);
report();
