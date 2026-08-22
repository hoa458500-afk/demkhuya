/**
 * ==========================================
 * Aurora 4.0
 * Stars Manager
 * Build 006
 * ==========================================
 */

class StarsManager {

    constructor(container) {

        this.container = container;

        this.count = 120;

        this.stars = [];

    }

    init() {

        if (!this.container) return;

        this.createStars();

    }

    createStars() {

    this.destroy();

    for (let i = 0; i < this.count; i++) {

        this.createStar();

    }

}

    createStar() {

        const star = document.createElement("div");

        star.className = "aurora-star";

        // ==========================================
// Aurora 5.0
// Individual Dawn / Dusk Timing
// ==========================================

// Mỗi ngôi sao biến mất khác nhau lúc sáng
star.dataset.dawnOffset =
    (
        Math.random() *
        0.050
    ).toFixed(4);


// Và trở lại khác nhau khi tối
star.dataset.duskOffset =
    (
        Math.random() *
        0.055
    ).toFixed(4);

star.style.setProperty(
    "--star-twinkle-duration",
    `${2.5 + Math.random() * 3}s`
);

        this.randomPosition(star);

        const size = this.randomSize();

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        const color = Math.random();

if (color < 0.90) {

    star.style.background = "#ffffff";

} else if (color < 0.97) {

    star.style.background = "#dfe8ff";

} else {

    star.style.background = "#fff4cf";

}

        star.style.animationDelay =
            `${Math.random() * 5}s`;

        star.style.animationDuration =
            `${2 + Math.random() * 3}s`;

        this.container.appendChild(star);

        this.stars.push(star);

    }

    randomPosition(star) {

    star.style.left = `${Math.random() * 100}%`;

    const y = Math.pow(Math.random(), 1.6) * 100;

    star.style.top = `${y}%`;

}

    randomSize() {

        const value = Math.random();

        if (value < 0.80) return 1;

        if (value < 0.95) return 2;

        return 3;

    }

    destroy() {

    this.stars.forEach(star => star.remove());

    this.stars = [];

}

}