/**
 * ==========================================
 * Aurora Engine
 * Flower Entity
 * ------------------------------------------
 * Creates one lightweight flower.
 * Build 001
 * ==========================================
 */

class Flower {

    constructor(container, options = {}) {

        this.container = container;

        this.element = null;

        this.left =
            options.left ?? 50;

        this.bottom =
            options.bottom ?? -8;

        this.scale =
            options.scale ?? 1;

        this.stemHeight =
            options.stemHeight ?? 42;

        this.petalCount =
            options.petalCount ?? 6;

        this.tone =
            options.tone ?? 0;

        this.sway =
            options.sway ?? 2;

        this.duration =
            options.duration ?? 6;

        this.delay =
            options.delay ?? 0;

    }


    // ==========================================
    // Create
    // ==========================================

    create() {

        if (!this.container) return;

        if (this.element) return;


        const flower =
            document.createElement("div");

        flower.className =
            "flower";

        flower.dataset.tone =
            this.tone;

        flower.setAttribute(
            "aria-hidden",
            "true"
        );


        flower.style.left =
            `${this.left}%`;

        flower.style.bottom =
            `${this.bottom}px`;


        flower.style.setProperty(
            "--flower-scale",
            this.scale
        );

        flower.style.setProperty(
            "--flower-stem-height",
            `${this.stemHeight}px`
        );

        flower.style.setProperty(
            "--flower-sway",
            `${this.sway}deg`
        );

        flower.style.setProperty(
            "--flower-duration",
            `${this.duration}s`
        );

        flower.style.setProperty(
            "--flower-delay",
            `${this.delay}s`
        );


        // ======================================
        // Body
        // ======================================

        const body =
            document.createElement("div");

        body.className =
            "flower-body";


        // ======================================
        // Stem
        // ======================================

        const stem =
            document.createElement("span");

        stem.className =
            "flower-stem";


        // ======================================
        // Flower Head
        // ======================================

        const head =
            document.createElement("div");

        head.className =
            "flower-head";


        // ======================================
        // Petals
        // ======================================

        for (
            let i = 0;
            i < this.petalCount;
            i++
        ) {

            const petal =
                document.createElement("span");

            petal.className =
                "flower-petal";


            const angle =
                (
                    360 /
                    this.petalCount
                ) * i;


            petal.style.setProperty(
                "--petal-angle",
                `${angle}deg`
            );


            head.appendChild(
                petal
            );

        }


        // ======================================
        // Flower Center
        // ======================================

        const center =
            document.createElement("span");

        center.className =
            "flower-center";


        head.appendChild(
            center
        );


        body.appendChild(
            stem
        );

        body.appendChild(
            head
        );

        flower.appendChild(
            body
        );


        this.container.appendChild(
            flower
        );


        this.element = flower;

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.element?.remove();

        this.element = null;

    }

}