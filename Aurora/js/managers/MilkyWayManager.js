/**
 * ==========================================
 * Aurora Engine
 * Milky Way Manager
 * ------------------------------------------
 * Creates the cinematic Milky Way layer.
 * ==========================================
 */

class MilkyWayManager {

    constructor(container) {

        this.container = container;
        this.element = null;

    }

    init() {

        if (!this.container) return;

        this.destroy();

        this.create();

    }

    create() {

        this.element = document.createElement("div");

        this.element.id = "milky-way";

        this.container.appendChild(this.element);

    }

    destroy() {

        if (this.element) {

            this.element.remove();
            this.element = null;

        }

    }

}