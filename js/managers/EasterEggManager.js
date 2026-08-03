/**
 * ==========================================
 * Aurora 4.0
 * Easter Egg Manager
 * Build 001
 * ==========================================
 */

class EasterEggManager {

    constructor(world) {

        this.world = world;

        this.started = false;

    }

    start() {

        if (this.started) return;

        this.started = true;

    }

    destroy() {

        this.started = false;

    }

}