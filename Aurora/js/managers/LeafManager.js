/**
 * ==========================================
 * Aurora Engine
 * Leaf Manager
 * ------------------------------------------
 * Manages leaf spawning.
 * Build 001
 * ==========================================
 */

class LeafManager {

    constructor(container) {

        this.container = container;

        this.leaf = null;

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
            20000 +
            Math.random() * 25000;

        this.spawnTimer =
            setTimeout(() => {

                this.spawn();

            }, delay);

    }

    spawn() {

        if (this.leaf) return;

        const w = this.container.clientWidth;
        const h = this.container.clientHeight;

        this.leaf = new Leaf(
            this.container,
            {

                x:
                    w * (0.18 + Math.random() * 0.12),

                y:
                    h * (0.10 + Math.random() * 0.08),

                vx:
                    0.35 +
                    Math.random() * 0.35,

                vy:
                    0.45 +
                    Math.random() * 0.25,

                rotation:
                    -15 +
                    Math.random() * 30,

                rotationSpeed:
                    -0.25 +
                    Math.random() * 0.5,

                waveAmplitude:
                    6 +
                    Math.random() * 4,

                waveSpeed:
                    0.02 +
                    Math.random() * 0.015,

                onDestroy: () => {

                    this.leaf = null;

                    this.scheduleSpawn();

                }

            }
        );

        this.leaf.create();

        this.leaf.start();

    }

    destroy() {

        clearTimeout(this.spawnTimer);

        this.spawnTimer = null;

        this.leaf?.destroy();

        this.leaf = null;

    }

}