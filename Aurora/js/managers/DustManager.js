/**
 * ==========================================
 * Aurora 4.0
 * Dust Manager
 * Build 001
 * ==========================================
 */

class DustManager {

    constructor(container) {

        this.container = container;
        this.particles = [];

    }

    init() {

        if (!this.container) return;

        this.destroy();

        const count = 16;

        for (let i = 0; i < count; i++) {

            this.create();

        }

    }

    create() {

        const particle = document.createElement("div");

        particle.className = "dust";

        const size = 1 + Math.random() * 2;
const opacity = 0.04 + Math.random() * 0.08;

const moveX = -20 + Math.random() * 40;
const moveY = -20 + Math.random() * 40;

const duration = 25 + Math.random() * 20;
const delay = -Math.random() * duration;

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.top =
            `${Math.random() * 100}%`;

            particle.style.width = `${size}px`;
particle.style.height = `${size}px`;

particle.style.opacity = opacity;

particle.style.setProperty("--dust-x", `${moveX}px`);
particle.style.setProperty("--dust-y", `${moveY}px`);
particle.style.setProperty("--dust-duration", `${duration}s`);
particle.style.setProperty("--dust-delay", `${delay}s`);

        this.container.appendChild(particle);

        this.particles.push(particle);

    }

    destroy() {

        this.particles.forEach(particle => particle.remove());

        this.particles = [];

    }

}