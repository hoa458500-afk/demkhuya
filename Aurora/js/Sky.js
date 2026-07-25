/**
 * ==========================================
 * Aurora 4.0
 * Sky
 * Build 003
 * ==========================================
 */

class Sky {

    constructor(container) {

        this.container = container;

        this.moon = null;

    }

    init() {

        if (!this.container) return;

        this.createMoon();

    }

    createMoon() {

        this.moon = new Moon(this.container);

        this.moon.init();

    }

}