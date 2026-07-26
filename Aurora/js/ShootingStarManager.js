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
    this.timer = null;

}

    init() {

        this.schedule();

    }

    schedule() {

    const delay =
        18000 + Math.random() * 27000;

    this.timer = setTimeout(() => {

        this.spawn();

        if (Math.random() < 0.10) {

            setTimeout(() => {

                this.spawn();

            }, 300);

        }

        this.schedule();

    }, delay);

}

    spawn() {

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

        star.remove();

    });

}

    destroy() {

    clearTimeout(this.timer);

}

}