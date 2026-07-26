/**
 * ==========================================
 * Aurora 4.0
 * Moon
 * Build 003
 * ==========================================
 */

class Moon {

    constructor(container) {

        this.container = container;
        this.element = null;

    }

    init() {

        if (!this.container) return;

        this.create();

    }

    create() {

    if (this.element) return;

    this.element = document.createElement("div");

    this.element.id = "aurora-moon";

    this.container.appendChild(this.element);

}

}