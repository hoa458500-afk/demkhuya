/**
 * ==========================================
 * Aurora Engine
 * Firefly Entity
 * ------------------------------------------
 * Represents a single firefly.
 * Build 001
 * ==========================================
 */

class Firefly {

    constructor(container) {

        this.container = container;

        this.firefly = null;

        this.debug = true;

        this.active = false;

        // Position
this.x = 0;
this.y = 0;

this.baseX = 0;
this.baseY = 0;

// Motion
this.time = 0;
this.waveSpeed = 0.02;
this.waveWidth = 12;
this.waveHeight = 8;

this.animationId = null;

this.glowTime = Math.random() * Math.PI * 2;

this.glowSpeed = 0.04 + Math.random() * 0.03;

    }

    create() {

    this.firefly = document.createElement("div");

    this.firefly.className = "firefly";

    this.container.appendChild(this.firefly);

   this.baseX =
    this.container.clientWidth *
    (0.15 + Math.random() * 0.70);

this.baseY =
    this.container.clientHeight *
    (0.55 + Math.random() * 0.35);

this.x = this.baseX;
this.y = this.baseY;

this.render();

}

    update() {

        if (!this.firefly) return;

    this.time += this.waveSpeed;

    this.glowTime += this.glowSpeed;

const glow =
    0.35 +
    (Math.sin(this.glowTime) + 1) * 0.325;

this.firefly.style.opacity = glow;

    this.x =
        this.baseX +
        Math.sin(this.time) *
        this.waveWidth;

    this.y =
        this.baseY +
        Math.cos(this.time * 0.8) *
        this.waveHeight;

    this.render();

}

    render() {

    if (!this.firefly) return;

    this.firefly.style.transform =
    `translate3d(${this.x}px, ${this.y}px, 0)`;

}

    destroy() {

    cancelAnimationFrame(this.animationId);

    this.animationId = null;

    if (this.firefly) {

        this.firefly.remove();

        this.firefly = null;

    }

}

    startFloating() {

    cancelAnimationFrame(this.animationId);

    this.animationId =
        requestAnimationFrame(() => this.update());

}

}