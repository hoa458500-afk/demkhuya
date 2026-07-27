/**
 * ==========================================
 * Aurora Engine
 * Leaf Entity
 * ------------------------------------------
 * Represents a single falling leaf.
 * Build 001
 * ==========================================
 */

class Leaf {

    constructor(container, options = {}) {

        this.container = container;

        this.element = null;

        this.animationId = null;

        this.onDestroy = options.onDestroy ?? null;

        // Position
        this.x = options.x ?? 0;
        this.y = options.y ?? 0;

        // Velocity
        this.vx = options.vx ?? 0.5;
        this.vy = options.vy ?? 0.5;

        // Motion
        this.time = 0;

        this.waveAmplitude =
            options.waveAmplitude ?? 8;

        this.waveSpeed =
            options.waveSpeed ?? 0.025;

        this.rotation =
            options.rotation ?? 0;

        this.rotationSpeed =
            options.rotationSpeed ?? 0.2;

    }

    create() {

        this.element = document.createElement("img");

        this.element.className = "leaf";

        this.element.src = "assets/leaf/leaf-1.webp";

        this.element.alt = "Leaf";

        this.container.appendChild(this.element);

        this.render();

    }

    start() {

        cancelAnimationFrame(this.animationId);

        this.update();

    }

    update() {

        this.time += this.waveSpeed;

        this.x += this.vx;

        this.y += this.vy;

        this.rotation += this.rotationSpeed;

        this.render();

        if (
            this.x > this.container.clientWidth + 80 ||
            this.y > this.container.clientHeight + 80
        ) {

            this.destroy();

            return;

        }

        this.animationId =
            requestAnimationFrame(() => this.update());

    }

    render() {

        if (!this.element) return;

        const drift =
            Math.sin(this.time) *
            this.waveAmplitude;

        this.element.style.transform =
            `translate3d(${this.x + drift}px, ${this.y}px, 0)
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