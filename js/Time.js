/**
 * ==========================================
 * Aurora Engine
 * Time
 * ==========================================
 */

class Time {

    constructor() {

        this.delta = 0;
        this.elapsed = 0;
        this.last = performance.now();

    }

    update() {

        const now = performance.now();

        this.delta = (now - this.last) / 1000;

        this.elapsed += this.delta;

        this.last = now;

    }

}