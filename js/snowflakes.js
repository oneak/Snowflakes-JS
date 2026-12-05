/*
 * Christmas Snowflake Demo
 * Original by Oneak 2026 – Realm Madness
 * https://realmmadness.blogspot.com
 * License: CC BY 4.0 – Credit required: "Created by Oneak"
 */

// ---------- 1. Settings ----------
const CONFIG = {
    emojis: ['❅', '❆', '🎄', '🎁', '🌟', '🎅'],
    maxFlakes: 25,        // how many snowflakes at the same time
    spawnChance: 0.08,    // chance of a new flake on every frame
    minSize: 10,          // px
    maxSize: 20,          // px
    minSpeed: 0.7,        // fall speed (px per frame)
    maxSpeed: 1.8,
    windStrength: 0.8,    // strength of the sideways drift
    windFrequency: 0.02   // how quickly the wind changes direction
};

// Helpers
const random = (min, max) => Math.random() * (max - min) + min;
const randomEmoji = () =>
    CONFIG.emojis[Math.floor(Math.random() * CONFIG.emojis.length)];

// ---------- 2. Snowflake class ----------
class Snowflake {
    constructor(container) {
        this.container = container;
        this.el = document.createElement('div');
        this.el.className = 'snowflake';
        this.reset();
        container.appendChild(this.el);
    }

    // Gives the flake new random properties and moves it back to the top
    reset() {
        this.size = Math.floor(random(CONFIG.minSize, CONFIG.maxSize));
        this.x = random(0, this.container.clientWidth);
        this.y = -this.size;
        this.speedY = random(CONFIG.minSpeed, CONFIG.maxSpeed);
        this.rotation = random(0, 360);
        this.rotationSpeed = random(-0.35, 0.35);
        this.windPhase = random(0, Math.PI * 2); // every flake sways at its own pace

        this.el.textContent = randomEmoji();
        this.el.style.fontSize = `${this.size}px`;
        this.el.style.opacity = random(0.6, 1);
    }

    update() {
        this.y += this.speedY;

        // Sideways drift using a sine wave
        this.x += Math.sin(this.y * CONFIG.windFrequency + this.windPhase) * CONFIG.windStrength;
        this.rotation += this.rotationSpeed;

        // Off the edge -> back to the top
        const outBottom = this.y > this.container.clientHeight;
        const outSides = this.x < -this.size || this.x > this.container.clientWidth;
        if (outBottom || outSides) this.reset();

        this.draw();
    }

    draw() {
        this.el.style.transform =
            `translate(${this.x}px, ${this.y}px) rotate(${this.rotation}deg)`;
    }
}

// ---------- 3. Animation loop ----------
const snowContainer = document.getElementById('snow');
const flakes = [];
let frameId = null;

function animate() {
    // Create new flakes until the maximum is reached
    if (flakes.length < CONFIG.maxFlakes && Math.random() < CONFIG.spawnChance) {
        flakes.push(new Snowflake(snowContainer));
    }

    flakes.forEach(flake => flake.update());
    frameId = requestAnimationFrame(animate);
}

function start() {
    if (frameId === null) animate();
}

function stop() {
    cancelAnimationFrame(frameId);
    frameId = null;
}

// ---------- 4. Start ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
    window.addEventListener('load', start);

    // Save battery: pause when the tab is hidden
    document.addEventListener('visibilitychange', () => {
        document.hidden ? stop() : start();
    });
}
