/**
 * ==========================================
 * Aurora Engine
 * Firefly Manager
 * ------------------------------------------
 * Manages all fireflies.
 * Build 001
 * ==========================================
 */

class FireflyManager {

    constructor(container) {

        this.container = container;

        this.fireflies = [];

        this.animationId = null;

    }

    init() {

    for (let i = 0; i < 20; i++) {

        this.spawn();

    }

    this.start();

}

    create() {

    }

    destroy() {

    cancelAnimationFrame(this.animationId);

    this.animationId = null;

    this.fireflies.forEach(f => f.destroy());

    this.fireflies = [];

}

    spawn() {

    const firefly =
        new Firefly(this.container);

    firefly.create();

    this.fireflies.push(firefly);

}

start() {

    cancelAnimationFrame(this.animationId);

    this.update();

}

update() {

    for (const firefly of this.fireflies) {

        firefly.update();

    }

    this.animationId =
        requestAnimationFrame(() => this.update());

}

}