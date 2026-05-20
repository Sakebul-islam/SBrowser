# sBrowser - A Simple, Privacy-Focused Browser

A lightweight, privacy-first browser built with Electron and Chromium. **Zero tracking, no telemetry.**

## Features

✅ **Privacy-First Design**
- No telemetry or analytics
- No tracking or data collection
- Session data cleared on close
- Permissions denied by default
- Sandboxed webview

✅ **Basic Browser Functionality**
- Back/Forward/Reload buttons
- Address bar with search
- Keyboard shortcuts (Ctrl+L for address bar)
- Clean, minimal UI
- Quick access shortcuts

✅ **Lightweight & Fast**
- Minimal dependencies
- Chromium-based (via Electron)
- Low memory footprint
- Hardware acceleration disabled for privacy

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup

```bash
cd sbrowser
npm install
```

## Running the Browser

```bash
npm start
```

For development mode:
```bash
npm run dev
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+L` or `Cmd+L` | Focus address bar |
| `Enter` | Navigate to URL |
| `Ctrl+R` | Reload page |
| `Ctrl+W` | Close window |
| `Alt+Left` | Back |
| `Alt+Right` | Forward |

## Privacy & Security Features

### What This Browser Does NOT Do
- ❌ No telemetry collection
- ❌ No crash reporting
- ❌ No analytics
- ❌ No history syncing
- ❌ No advertisement tracking
- ❌ No third-party cookies (by default)

### Technical Safeguards
- Context isolation enabled
- Node integration disabled
- Sandbox mode active
- All permissions blocked by default
- Session storage cleared automatically
- Spell checker disabled

## Usage

### Browse the Web
1. Type a URL in the address bar
2. Press Enter or click "Go"
3. Navigate using Back/Forward buttons

### Search
1. Type your search query in the address bar
2. Press Enter
3. Results from Google (you can change the search engine)

### Shortcuts
Click any of the quick-access shortcuts on the start page, or add your own URLs.

## Project Structure

```
sbrowser/
├── main.js          # Main process (Electron)
├── preload.js       # Secure IPC bridge
├── renderer.js      # Renderer process (UI logic)
├── index.html       # Browser UI
├── package.json     # Project metadata
└── README.md        # This file
```

## Customization

### Change Default Search Engine
Edit the `navigateTo()` function in `renderer.js`:

```javascript
// Change from Google to another search engine
finalUrl = 'https://duckduckgo.com/?q=' + encodeURIComponent(url);
```

### Add More Shortcuts
Edit the shortcuts section in `index.html`:

```html
<div class="shortcut" onclick="navigateTo('https://example.com')">
  <div class="shortcut-title">Example</div>
  <div class="shortcut-url">example.com</div>
</div>
```

## Building for Distribution

To create a standalone executable:

```bash
npm install --save-dev electron-builder
```

Then configure `package.json` with build scripts.

## License

MIT License - Feel free to use and modify

## Notes

- This is a basic implementation focused on privacy and simplicity
- For production use, consider adding additional security hardening
- Regular updates to Electron are recommended for security patches
- This browser does not include advanced features like extensions or syncing
