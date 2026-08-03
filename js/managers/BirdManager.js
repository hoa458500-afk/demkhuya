/**
 * ==========================================
 * Aurora Engine
 * Bird Manager
 * ------------------------------------------
 * Manages bird spawning.
 * Build 001
 * ==========================================
 */

class BirdManager {

    constructor(container) {

        this.container = container;

this.running = false;

this.bird = null;

this.spawnTimer = null;

    }

    init() {

    if (this.running) return;

    this.running = true;

    this.scheduleSpawn();

}

    create() {

    }

    scheduleSpawn() {

        if (!this.running) return;

        clearTimeout(this.spawnTimer);

        const delay =
            45000 +
            Math.random() * 45000;

        this.spawnTimer = setTimeout(() => {

    if (!this.running) return;

    this.spawn();

}, delay);

    }

    spawn() {

        if (!this.running) return;

        if (this.bird) return;

        this.bird = new Bird(
            this.container,
            {

                x: -80,

                y:
                    this.container.clientHeight *
                    (0.18 + Math.random() * 0.18),

                speed:
                    1 +
                    Math.random() * 0.8,

                rotation:
                    -6 +
                    Math.random() * 12,

                onDestroy: () => {

                    this.bird = null;

                    this.scheduleSpawn();

                }

            }
        );

        this.bird.create();

        this.bird.start();

    }

    destroy() {

    this.running = false;

    clearTimeout(this.spawnTimer);

    this.spawnTimer = null;

    this.bird?.destroy();

    this.bird = null;

}

}