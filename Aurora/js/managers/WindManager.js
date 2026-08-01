/**
 * ==========================================
 * Aurora Engine
 * Wind Manager
 * ------------------------------------------
 * Controls ambient wind cycles.
 * ==========================================
 */

class WindManager {

    constructor() {

        this.enabled = true;

        this.isWindy = false;

        this.strength = 1;

        this.timer = null;

    }

    init() {

        if (!this.enabled) return;

        this.schedule();

    }

    schedule() {

        const wait = this.random(50000, 90000);

        this.timer = setTimeout(() => {

            this.startWind();

        }, wait);

    }

    startWind() {

        this.isWindy = true;

        this.strength = this.random(1.2, 1.5);

        console.log("🌬 Wind Start", this.strength);

        const duration = this.random(5000, 8000);

        this.timer = setTimeout(() => {

            this.stopWind();

        }, duration);

    }

    stopWind() {

        this.isWindy = false;

        // Bình thường
this.strength = 1.0;

        console.log("🍃 Wind Stop");

        this.schedule();

    }

    random(min, max) {

        return min + Math.random() * (max - min);

    }

    destroy() {

        clearTimeout(this.timer);

    }

}