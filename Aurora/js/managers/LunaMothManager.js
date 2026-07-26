/**
 * ==========================================
 * Aurora Engine
 * Luna Moth Manager
 * ------------------------------------------
 * Natural Flight Engine
 * Build 004
 * ==========================================
 */

class LunaMothManager {

    constructor(container) {

        this.container = container;

        this.debug = true;

        this.spawnTimer = null;

    }

    init() {

        setTimeout(() => {

            this.spawn();

        }, 1000);

    }

    scheduleSpawn() {

        const delay = this.debug ? 1000 : 60000;

        this.spawnTimer = setTimeout(() => {

            this.spawn();

        }, delay);

    }

    spawn() {

        const moth = new LunaMoth(this.container);

        moth.create();

    }

}