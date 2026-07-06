# Chirp — Minimal Twitter-like Frontend Template

This repository contains a simple, static social media template inspired by Twitter. It's a lightweight starter for prototyping a feed UI, compose box, and basic interactions (likes/reposts) using vanilla HTML/CSS/JS.

Features
- Responsive 3-column layout (sidebar, feed, trends)
- Compose box and character counter (280 chars)
- In-memory/localStorage feed with likes and reposts
- No build tools or backend required — static files only

How to use
1. Clone the repo:

   git clone https://github.com/alagbe003/social-media.git
   cd social-media

2. Open index.html in a browser. You can also serve it with a simple static server:

   python3 -m http.server 8000
   # then open http://localhost:8000

3. Click "New Post" to compose. Likes and reposts are persisted to localStorage (per browser).

Customization ideas
- Add user authentication and a backend (Node/Express, Firebase, etc.)
- Add image uploads and media previews
- Implement infinite scroll and pagination
- Add accessibility improvements and keyboard shortcuts

License
MIT — see LICENSE
