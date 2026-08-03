/**
 * ==========================================
 * Aurora 4.0
 * Shooting Star Manager
 * Build 010
 * ==========================================
 */

class ShootingStarManager {

    constructor(container) {

    this.container = container;
    this.running = false;
    this.timer = null;

}

    init() {

    if (this.running) return;

    this.running = true;

    this.schedule();

}

    schedule() {

    if (!this.running) return;

    clearTimeout(this.timer);

    const delay =
        18000 + Math.random() * 27000;

    this.timer = setTimeout(() => {

        if (!this.running) return;

        this.spawn();

        if (Math.random() < 0.10) {

            setTimeout(() => {

                if (!this.running) return;

                this.spawn();

            }, 300);

        }

        this.schedule();

    }, delay);

}

    spawn() {

    if (!this.running) return;

    if (!this.container) return;

    const star = document.createElement("div");

    const width = 120 + Math.random() * 100;

const duration = 0.9 + Math.random() * 0.7;

const angle = -35 + Math.random() * 10;

const travelX = -(360 + Math.random() * 120);

const travelY = 180 + Math.random() * 80;

    star.className = "shooting-star";

    star.style.top =
        `${10 + Math.random() * 40}%`;

    star.style.left =
        `${60 + Math.random() * 30}%`;

    star.style.width =
        `${width}px`;

    star.style.animationDuration =
        `${duration}s`;

    star.style.setProperty(
    "--shoot-angle",
    `${angle}deg`
);

    star.style.setProperty(
    "--shoot-x",
    `${travelX}px`
);

star.style.setProperty(
    "--shoot-y",
    `${travelY}px`
);

    this.container.appendChild(star);

    star.addEventListener("animationend", () => {

    if (star.isConnected) {

        star.remove();

    }

}, { once: true });

}

    destroy() {

    this.running = false;

    clearTimeout(this.timer);

    this.timer = null;

}

}