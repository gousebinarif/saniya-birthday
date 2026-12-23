# SANIYA.exe — Birthday Surprise

A responsive, romantic pink-and-purple birthday website for Saniya Maryam. It includes a developer-style terminal intro, a personal letter, editable memory placeholders, an interactive birthday cake, and floating hearts.

## Project files

```text
saniya_birthday_surprise/
├── index.html
├── styles.css
├── script.js
├── README.md
└── qr/
    └── README.md
```

## 1. Preview on your computer

1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. For the best preview, use VS Code and the **Live Server** extension, then click **Go Live**.

No build tools, framework, server, or API key are required. Google Fonts are loaded from the internet; system fallback fonts are used if offline.

## 2. Personalize it before sending

Open `index.html` and edit:
- The letter inside `<div class="letter-content">`.
- The three reasons in `.reason-card`.
- The memory placeholders in `.memory-grid`.

To add your own photos, put image files in `assets/` and replace a memory placeholder with, for example:

```html
<div class="memory-photo">
  <img src="assets/our-photo.jpg" alt="A favourite memory together">
  <p>One of my favourite days with you.</p>
</div>
```

Add this CSS to `styles.css`:

```css
.memory-photo img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  border-radius: 12px;
}
```

Use photos you both are comfortable sharing. If you add photos, keep them in the project folder before uploading to GitHub.

## 3. Publish free with GitHub Pages

1. Sign in to GitHub and create a **public** repository, for example `saniya-birthday`.
2. Upload `index.html`, `styles.css`, `script.js`, `README.md`, and the `assets` folder (if used) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Your address will look like:

   `https://YOUR-GITHUB-USERNAME.github.io/saniya-birthday/`

7. Open the published address on your phone and test it before making the QR code.

## 4. Create the QR code

A QR code must contain the final published website address. Do this only after GitHub Pages is live.

### Option A — Python

Install the QR package:

```bash
py -m pip install "qrcode[pil]"
```

Run:

```bash
py make_qr.py "https://YOUR-GITHUB-USERNAME.github.io/saniya-birthday/"
```

The script saves `saniya-birthday-qr.png`.

### Option B — QR website

Paste your final GitHub Pages URL into a reputable QR-code generator, download the PNG, and test it with your phone camera. Do not use a temporary preview URL.

## 5. Before you give it to her

- Check the published URL on mobile data, not only your Wi-Fi.
- Scan the QR code from a second phone.
- Check that all photos load.
- Keep the GitHub repository public if using free GitHub Pages.
- Avoid uploading private information or photos she would not want publicly accessible.

## Important privacy note

A public GitHub Pages site is accessible to anyone who has the URL or QR code. The surprise is not password-protected. Do not add private, intimate, or sensitive photos or information. If you need a genuinely private page, use a hosting option with access control rather than relying on an obscure URL.

## Birthday date

The page is configured as a birthday-day celebration for **23 December 2026**. The date is shown in the project brief; the page does not display a countdown.
