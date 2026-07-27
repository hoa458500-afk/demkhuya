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

        this.moths = [];

    }

    init() {

    this.spawn();

    this.scheduleSpawn();

}

    scheduleSpawn() {

    const delay =
        15000 + Math.random() * 20000;

    this.spawnTimer = setTimeout(() => {

        this.spawn();

        this.scheduleSpawn();

    }, delay);

}

    spawn() {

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

    clearTimeout(this.spawnTimer);

    this.spawnTimer = null;

    this.moths.forEach(m => m.destroy());

    this.moths = [];

}

}