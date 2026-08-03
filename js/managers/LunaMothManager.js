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

        this.running = false;

        this.debug = true;

        this.spawnTimer = null;

        this.moths = [];

    }

    init() {

    if (this.running) return;

    this.running = true;

    this.spawn();

    this.scheduleSpawn();

}

    scheduleSpawn() {

    if (!this.running) return;

    clearTimeout(this.spawnTimer);

    const delay =
        15000 + Math.random() * 20000;

    this.spawnTimer = setTimeout(() => {

        if (!this.running) return;

        this.spawn();

        this.scheduleSpawn();

    }, delay);

}

    spawn() {

        if (!this.running) return;

    if (this.moths.length >= 3) {

        return;

    }

    const moth = new LunaMoth(

        this.container,

        (deadMoth) => {

            this.moths =
                this.moths.filter(
                    m => m !== deadMoth
                );

        }

    );

    moth.create();

    this.moths.push(moth);

}

destroy() {

    this.running = false;

    clearTimeout(this.spawnTimer);

    this.spawnTimer = null;

    this.moths.forEach(m => m.destroy());

    this.moths.length = 0;

}

}