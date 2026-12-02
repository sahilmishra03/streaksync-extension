// Offscreen document: service workers cannot use matchMedia, so this hidden page watches
// Chrome's light/dark mode and tells the background worker, which swaps the toolbar icon.
//
// matchMedia "change" events fire during rendering, and a hidden offscreen page never renders,
// so the event alone is not enough. The query value itself stays current, so it is also re-read
// every second and reported only when it changes.
const media = matchMedia('(prefers-color-scheme: dark)');
const CHECK_EVERY_MS = 1000;
let lastScheme = null;

function report() {
  const scheme = media.matches ? 'dark' : 'light';
  if (scheme === lastScheme) return;
  chrome.runtime.sendMessage({ action: 'colorScheme', scheme }, (res) => {
    // Retry on the next tick if the worker could not take it
    if (chrome.runtime.lastError || !res?.success) lastScheme = null;
  });
  lastScheme = scheme;
}

media.addEventListener('change', report);
setInterval(report, CHECK_EVERY_MS);
report();
