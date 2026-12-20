[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/dulakgg)

# Statbit

<img src="public/icon128.png" width="128" alt="Statbit logo" />

Statbit is a small Chrome extension that turns any JSON API into a quick-glance dashboard right in your popup.

Add a category, drop in an API endpoint, pick the value you want to track, and Statbit fetches it and shows it neatly on your home page. Click any card to open the source link. Simple, fast, and no bloated dashboards for numbers you keep checking anyway.

### What it does
- Group tracked stats into categories
- Save API endpoints and pull a specific value using a data path
- Show live values in a clean popup UI
- Keep everything stored locally in your browser (`chrome.storage.local`)

### Setup
1. Clone the repo
2. Run `npm install`
3. Run `npm run build`
4. Load the `dist` folder as an unpacked extension in `chrome://extensions`

Built with React, TypeScript, Vite, and Tailwind.

**Version:** v1.0.0