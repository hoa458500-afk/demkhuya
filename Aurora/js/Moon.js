/**
 * ==========================================
 * Aurora 4.0
 * Moon
 * Build 004
 * ==========================================
 */

class Moon {

    constructor(container) {

        this.container = container;

        this.element = null;

        this.atmosphere = null;

    }

    init() {

        if (!this.container) return;

        this.createAtmosphere();

        this.create();

    }

    createAtmosphere() {

        if (this.atmosphere) return;

        this.atmosphere = document.createElement("div");

        this.atmosphere.id = "moon-atmosphere";

        this.container.appendChild(this.atmosphere);

    }

    create() {

        if (this.element) return;

        this.element = document.createElement("div");

        this.element.id = "aurora-moon";

        this.container.appendChild(this.element);

    }

    destroy() {

        this.atmosphere?.remove();

        this.element?.remove();

        this.atmosphere = null;

        this.element = null;

    }

}