/**
 * ==========================================
 * Aurora 5.0
 * Moon
 * ------------------------------------------
 * CSS Moon + Celestial Path Wrapper
 * Build 005
 * ==========================================
 */

class Moon {

    constructor(container) {

        this.container = container;

        this.layer = null;

        this.element = null;

        this.atmosphere = null;

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (!this.container) return;

        this.createLayer();

        this.createAtmosphere();

        this.create();

    }


    // ==========================================
    // Moon Layer
    // ==========================================

    createLayer() {

        if (this.layer) return;


        this.layer =
            document.createElement("div");


        this.layer.id =
            "moon-layer";


        this.layer.setAttribute(
            "aria-hidden",
            "true"
        );


        this.container.appendChild(
            this.layer
        );

    }


    // ==========================================
    // Atmosphere
    // ==========================================

    createAtmosphere() {

        if (this.atmosphere) return;


        this.atmosphere =
            document.createElement("div");


        this.atmosphere.id =
            "moon-atmosphere";


        this.layer.appendChild(
            this.atmosphere
        );

    }


    // ==========================================
    // Moon
    // ==========================================

    create() {

        if (this.element) return;


        this.element =
            document.createElement("div");


        this.element.id =
            "aurora-moon";


        this.element.classList.add(
            "moon-visible"
        );


        this.layer.appendChild(
            this.element
        );

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.layer?.remove();


        this.layer = null;

        this.atmosphere = null;

        this.element = null;

    }

}