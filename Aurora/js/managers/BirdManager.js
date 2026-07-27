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

        this.bird = null;

        this.spawnTimer = null;

    }

    init() {

        this.scheduleSpawn();

    }

    create() {

    }

    scheduleSpawn() {

        clearTimeout(this.spawnTimer);

        const delay =
            45000 +
            Math.random() * 45000;

        this.spawnTimer =
            setTimeout(() => {

                this.spawn();

            }, delay);

    }

    spawn() {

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

        clearTimeout(this.spawnTimer);

        this.spawnTimer = null;

        this.bird?.destroy();

        this.bird = null;

    }

}