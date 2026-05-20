const backBtn = document.getElementById('backBtn');
const forwardBtn = document.getElementById('forwardBtn');
const reloadBtn = document.getElementById('reloadBtn');
const stopBtn = document.getElementById('stopBtn');
const addressBar = document.getElementById('addressBar');
const goBtn = document.getElementById('goBtn');
const startPage = document.getElementById('startPage');
const webview = document.getElementById('webview');

// Update navigation buttons based on webview state
function updateNavButtons() {
  try {
    backBtn.disabled = !webview.canGoBack();
    forwardBtn.disabled = !webview.canGoForward();
  } catch (e) {
    backBtn.disabled = true;
    forwardBtn.disabled = true;
  }
}

// Webview events
webview.addEventListener('did-start-loading', () => {
  console.log('Loading started');
  reloadBtn.disabled = true;
  stopBtn.disabled = false;
});

webview.addEventListener('did-stop-loading', () => {
  console.log('Loading stopped');
  reloadBtn.disabled = false;
  stopBtn.disabled = true;
  updateNavButtons();
  updateAddressBar();

  // Ensure viewport is responsive
  webview.executeJavaScript(`
    var viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement('meta');
      viewport.name = 'viewport';
      viewport.content = 'width=device-width, initial-scale=1.0';
      document.head.appendChild(viewport);
    } else {
      viewport.content = 'width=device-width, initial-scale=1.0';
    }
  `).catch(e => console.log('Error setting viewport'));
});

webview.addEventListener('did-navigate', () => {
  console.log('Page navigated');
  updateAddressBar();
  updateNavButtons();
});

webview.addEventListener('will-navigate', (event) => {
  console.log('Will navigate to:', event.url);
  addressBar.value = event.url;
});

// Button click handlers
backBtn.addEventListener('click', () => {
  console.log('Back clicked');
  if (webview.canGoBack()) {
    webview.goBack();
  }
});

forwardBtn.addEventListener('click', () => {
  console.log('Forward clicked');
  if (webview.canGoForward()) {
    webview.goForward();
  }
});

reloadBtn.addEventListener('click', () => {
  console.log('Reload clicked');
  webview.reload();
});

stopBtn.addEventListener('click', () => {
  console.log('Stop clicked');
  webview.stop();
});

// Address bar handlers
addressBar.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    navigateTo(addressBar.value);
  }
});

goBtn.addEventListener('click', () => {
  navigateTo(addressBar.value);
});

function navigateTo(url) {
  if (!url.trim()) return;

  // Show webview, hide start page
  startPage.classList.add('hidden');
  webview.classList.remove('hidden');

  let finalUrl = url.trim();

  // Handle URL format
  if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
    if (finalUrl.includes('.') && !finalUrl.includes(' ')) {
      finalUrl = 'https://' + finalUrl;
    } else {
      finalUrl = 'https://www.google.com/search?q=' + encodeURIComponent(finalUrl);
    }
  }

  console.log('Navigating to:', finalUrl);
  webview.src = finalUrl;
  addressBar.value = finalUrl;
}

function updateAddressBar() {
  try {
    const url = webview.getURL();
    if (url) {
      addressBar.value = url;
    }
  } catch (e) {
    // webview might not have getURL in some versions
  }
}

// Keyboard shortcut Ctrl+L for address bar
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
    e.preventDefault();
    addressBar.focus();
    addressBar.select();
  }
});

// Handle window resize - make webview responsive
window.addEventListener('resize', () => {
  // Trigger responsive behavior
  if (!webview.classList.contains('hidden')) {
    webview.executeJavaScript(`
      window.dispatchEvent(new Event('resize'));
    `).catch(e => {});
  }
});

// Initialize
console.log('sBrowser renderer ready');
stopBtn.disabled = true;
backBtn.disabled = true;
forwardBtn.disabled = true;
