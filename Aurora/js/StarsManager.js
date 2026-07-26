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

        this.randomPosition(star);

        const size = this.randomSize();

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.animationDelay =
            `${Math.random() * 5}s`;

        star.style.animationDuration =
            `${2 + Math.random() * 3}s`;

        this.container.appendChild(star);

        this.stars.push(star);

    }

    randomPosition(star) {

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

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