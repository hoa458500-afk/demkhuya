/**
 * ==========================================
 * Aurora Engine
 * Bird Entity
 * ------------------------------------------
 * Represents a single bird.
 * Build 001
 * ==========================================
 */

class Bird {

    constructor(container, options = {}) {

        this.container = container;

        this.options = options;

        this.element = null;

        this.animationId = null;

        this.onDestroy = options.onDestroy ?? null;

        this.frames = [
    "assets/birds/bird-01.webp",
    "assets/birds/bird-02.webp",
    "assets/birds/bird-01.webp"
];

this.frameIntervals = [
    120,
    120,
    600
];

this.frameIndex = 0;
this.frameTimer = 0;

this.time = Math.random() * Math.PI * 2;
this.waveHeight = 5;
this.waveSpeed = 0.05;

        // Position
        this.x = options.x ?? -30;
        this.y = options.y ?? 120;

        // Motion
        this.speed = options.speed ?? 1.2;

        this.rotation = options.rotation ?? -8;

    }

    create() {

        this.element = document.createElement("img");

        this.element.className = "bird";

        this.element.src = this.frames[0];

        this.element.alt = "Bird";

        this.container.appendChild(this.element);

        this.render();

    }

    start() {

        cancelAnimationFrame(this.animationId);

        this.update();

    }

    update() {

        if (!this.element) return;

        this.time += this.waveSpeed;

this.x += this.speed;

        this.frameTimer += 16;

if (this.frameTimer >= this.frameIntervals[this.frameIndex]) {

    this.frameTimer = 0;

    this.frameIndex =
        (this.frameIndex + 1) % this.frames.length;

    this.element.src =
        this.frames[this.frameIndex];

}

        this.render();

        if (this.x > this.container.clientWidth + 40) {

            this.destroy();

            return;

        }

        this.animationId =
            requestAnimationFrame(() => this.update());

    }

    render() {

    if (!this.element) return;

    const offsetY =
        Math.sin(this.time) * this.waveHeight;

    this.element.style.transform =
        `translate3d(${this.x}px, ${this.y + offsetY}px, 0)
         rotate(${this.rotation}deg)`;

}

    destroy() {

        cancelAnimationFrame(this.animationId);

        this.animationId = null;

        if (this.element) {

            this.element.remove();

            this.element = null;

        }

        this.onDestroy?.();

    }

}