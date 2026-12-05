# Snowflakes

![Snowflakes preview](images/preview.png)

Christmas snowflakes made with plain JavaScript.

A lightweight snowfall animation where Christmas emoji (❅ ❆ 🎄 🎁 🌟 🎅) drift down the screen with wind and rotation. No libraries, no dependencies. The greeting always shows next year, and a step-by-step tutorial below explains how everything works.

**[❄️ Open Snowflakes](https://oneak.github.io/Snowflakes-JS/)**

## Project structure

```
Snowflakes-JS/
├── index.html          ← page structure
├── css/
│   └── style.css       ← styling
├── js/
│   ├── greeting.js     ← shows next year in the heading
│   └── snowflakes.js   ← the snow animation
├── images/
│   ├── preview.png     ← 1200×630 header image
│   ├── favicon.ico / .svg / -16x16 / -32x32 (.png)
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png / 512x512.png
│   └── site.webmanifest
└── README.md
```

The original single-file version is split into separate HTML, CSS and JavaScript files, so each file has one job.

## Step 1 – HTML (`index.html`)

Three parts of the page matter most:

```html
<link rel="stylesheet" href="css/style.css">

<div id="snow" aria-hidden="true"></div>

<script src="js/greeting.js"></script>
<script src="js/snowflakes.js"></script>
```

- `<link>` loads the styles.
- `#snow` is an empty layer where JavaScript adds the snowflakes. `aria-hidden` hides the decoration from screen readers.
- The scripts sit right before `</body>`, so the elements they use already exist when the code runs.

## Step 2 – CSS (`css/style.css`)

The snow layer covers the whole window but doesn't block clicks:

```css
#snow {
    position: fixed;
    inset: 0;
    z-index: 9999;
    pointer-events: none;
    overflow: hidden;
}
```

Every flake is `position: absolute` and moved with `transform`. `will-change: transform` tells the browser the element will be animated, which keeps the motion smooth.

The greeting also includes a link to the author's page:

```html
<p class="wishes">Warm wishes from <a href="https://realmmadness.itch.io/" target="_blank" rel="noopener">Realm Madness</a></p>
```

`target="_blank"` opens the link in a new tab, and `rel="noopener"` keeps that new tab from controlling your page.

## Step 3 – The yearly greeting (`js/greeting.js`)

The heading holds a placeholder for the year:

```html
<h1>🎄 Merry Christmas and Happy New Year <span id="next-year">2027</span>! 🎁</h1>
```

JavaScript replaces it with the current year plus one:

```js
const nextYear = new Date().getFullYear() + 1;
document.getElementById('next-year').textContent = nextYear;
```

`new Date().getFullYear()` returns the current year, so the page always shows next year without any editing.

> **Tip:** this always adds one year, so on 1 January it already shows the year after. To show the *current* year from January onward, use `new Date().getMonth() === 11 ? year + 1 : year` instead.

## Step 4 – The snow (`js/snowflakes.js`)

### 1. Settings in one place

```js
const CONFIG = {
    emojis: ['❅', '❆', '🎄', '🎁', '🌟', '🎅'],
    maxFlakes: 25,
    spawnChance: 0.08,
    minSize: 10,
    maxSize: 20,
    minSpeed: 0.7,
    maxSpeed: 1.8,
    windStrength: 0.8,
    windFrequency: 0.02
};
```

Change these values to get a different snowfall without touching the logic.

### 2. The Snowflake class

Each flake is an object with its own position (`x`, `y`), speed, size, rotation and wind phase:

```js
class Snowflake {
    constructor(container) { /* creates the element and calls reset() */ }
    reset()  { /* picks new random values and moves the flake to the top */ }
    update() { /* moves the flake by one frame */ }
    draw()   { /* applies the transform style */ }
}
```

### 3. Sideways drift with a sine wave

A flake doesn't fall straight down, because a sine value is added to its x position:

```js
this.x += Math.sin(this.y * CONFIG.windFrequency + this.windPhase) * CONFIG.windStrength;
```

`windPhase` is a random starting point, so every flake sways at its own pace.

### 4. The animation loop

```js
function animate() {
    if (flakes.length < CONFIG.maxFlakes && Math.random() < CONFIG.spawnChance) {
        flakes.push(new Snowflake(snowContainer));
    }
    flakes.forEach(flake => flake.update());
    requestAnimationFrame(animate);
}
```

`requestAnimationFrame` calls the function before every screen repaint, usually 60 times a second. New flakes appear gradually, so the snowfall starts softly.

### 5. Respecting the visitor

```js
window.matchMedia('(prefers-reduced-motion: reduce)')
document.addEventListener('visibilitychange', ...)
```

- If the visitor has asked their system for less motion, the animation doesn't start.
- When the tab is hidden, the animation pauses to save battery.

## Try it yourself

- Add ⛄ 🦌 🍪 to the `emojis` list.
- Raise `maxFlakes` to 80 for a snowstorm.
- Raise `windStrength` to 2 for a stronger wind.

## Publish on GitHub Pages

1. Create a new repository on GitHub and upload all the files, keeping the folder structure.
2. Go to **Settings → Pages**.
3. Choose **Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Save. After a moment the site is live at `https://oneak.github.io/Snowflakes-JS/`.

The header image `images/preview.png` is 1200×630 px, the right size for the README banner and for link previews (Open Graph).

## License and credits

Original demo: **Created by Oneak** – Realm Madness, 2026
https://realmmadness.blogspot.com

License: [Creative Commons Attribution 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Free for personal and commercial use as long as you credit the author ("Created by Oneak"). You may modify and share it.
