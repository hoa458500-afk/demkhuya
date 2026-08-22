/**
 * ==========================================
 * Aurora Engine
 * Sun Entity
 * ------------------------------------------
 * Daylight sun + atmosphere layer.
 * Build 001
 * ==========================================
 */

class Sun {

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

        if (this.layer) return;


        // ======================================
        // Sun Layer
        // ======================================

        this.layer =
            document.createElement("div");

        this.layer.id =
            "sun-layer";

        this.layer.setAttribute(
            "aria-hidden",
            "true"
        );


        // ======================================
        // Atmosphere
        // ======================================

        this.atmosphere =
            document.createElement("div");

        this.atmosphere.id =
            "sun-atmosphere";


        // ======================================
        // Sun
        // ======================================

        this.element =
            document.createElement("div");

        this.element.id =
            "aurora-sun";


        // ======================================
        // Assemble
        // ======================================

        this.layer.appendChild(
            this.atmosphere
        );

        this.layer.appendChild(
            this.element
        );

        this.container.appendChild(
            this.layer
        );

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.layer?.remove();

        this.layer = null;

        this.element = null;

        this.atmosphere = null;

    }

}