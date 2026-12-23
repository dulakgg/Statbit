[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/dulakgg)

# Statbit

<img src="public/icon128.png" width="128" alt="Statbit logo" />

**Turn any JSON API into a personal stats dashboard, right in your Chrome popup.**

Add categories, connect API endpoints, and choose which values to track using simple data paths. Statbit fetches and displays your stats at a glance. Click any stat to open its source.

**[Download Statbit from the Chrome Web Store](https://chromewebstore.google.com/detail/statbit/fpdfpfdkmjlbecdddmiblgdmobbhibbl)**

### Features
- Organize stats into custom categories
- Connect JSON API endpoints
- Select specific values using data paths
- View fetched stats in a compact popup dashboard
- Store all data locally using `chrome.storage.local`

### Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Build the extension: `npm run build`
4. Load the `dist` folder in `chrome://extensions` using Developer mode

Built with React, TypeScript, Vite, and Tailwind CSS.

**Version:** v1.0.1