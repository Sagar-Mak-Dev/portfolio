# Sagar Makwana: Video Editor Portfolio

Plain HTML, CSS and JavaScript. No build step. Open `index.html` to preview.

    index.html   style.css   script.js   fx.css   fx.js   README.md   assets/portrait.jpg

## Customise
| Change | Where |
|---|---|
| Name | `index.html`: title, meta tags, logo, hero, footer |
| Profile text | `index.html`: HERO and ABOUT |
| 2 videos and thumbnails | `script.js`: PROJECTS list |
| ALL WORK Drive link | `index.html`: search YOUR_FOLDER_LINK |
| Background image | `index.html`: `hero-bg` (file `assets/hero-bg.jpg`) |
| Email and phone | `index.html`: CONTACT (change every `mailto:` and `tel:`) |
| Instagram / LinkedIn | `index.html`: footer |
| Skills | `index.html`: SKILLS |
| Experience | `index.html`: EXPERIENCE |
| Colours | top of `style.css` |

### Adding a video
1. Paste a YouTube or Vimeo link in place of `PASTE_VIDEO_LINK_1` in `script.js`, or put an `.mp4` in `assets/` and use its path.
2. Put a 9:16 thumbnail in `assets/`, set `thumb`, and change the title and category.
3. For ALL WORK, share the Drive folder as "Anyone with the link" and paste it over the dummy link in `index.html`.

## Publish on GitHub Pages
1. Unzip the download. Sign in at github.com.
2. Click **+ > New repository**, name it `portfolio`, choose **Public**, and create it.
3. Click **uploading an existing file**. Drag in everything *inside* the unzipped folder, including `assets`. Commit.
4. Open **Settings > Pages**. Under *Build and deployment* choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
5. Wait a few minutes and refresh. Your address is shown there, usually `https://sagar-mak-dev.github.io/portfolio/`.
6. Put that address into the `og:image` tag in `index.html`.

## Animations
Background, cursor and scroll effects are in `fx.js` and `fx.css`. They are plain JavaScript, inspired by React Bits effects. To switch them off, remove those two lines from `index.html`.
