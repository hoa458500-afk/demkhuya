/**
 * ==========================================
 * Aurora Engine
 * Grass Entity
 * ------------------------------------------
 * Creates one lightweight grass cluster.
 * Build 001
 * ==========================================
 */

class Grass {

    constructor(container, options = {}) {

        this.container = container;

        this.element = null;

        this.bladeCount =
            options.bladeCount ?? 9;

        this.left =
            options.left ?? 50;

        this.bottom =
            options.bottom ?? -10;

        this.scale =
            options.scale ?? 1;

        this.opacity =
            options.opacity ?? 1;

    }


    // ==========================================
    // Create
    // ==========================================

    create() {

        if (!this.container) return;

        if (this.element) return;


        const cluster =
            document.createElement("div");

        cluster.className =
            "grass-cluster";


        cluster.style.left =
            `${this.left}%`;

        cluster.style.bottom =
            `${this.bottom}px`;


        cluster.style.setProperty(
            "--grass-scale",
            this.scale
        );

        cluster.style.setProperty(
            "--grass-cluster-opacity",
            this.opacity
        );


        // ======================================
        // Grass Blades
        // ======================================

        for (
            let i = 0;
            i < this.bladeCount;
            i++
        ) {

            cluster.appendChild(
                this.createBlade(i)
            );

        }


        this.container.appendChild(
            cluster
        );

        this.element = cluster;

    }


    // ==========================================
    // Create Blade
    // ==========================================

    createBlade(index) {

        const blade =
            document.createElement("span");

        blade.className =
            "grass-blade";


        const normalized =
            this.bladeCount <= 1
                ? 0.5
                : index /
                  (this.bladeCount - 1);


        // ======================================
        // Position
        // ======================================

        const x =
            -30 +
            normalized * 60 +
            (
                -5 +
                Math.random() * 10
            );


        // Cọng ở giữa cao hơn một chút
        const centerBias =
            1 -
            Math.abs(
                normalized - 0.5
            ) * 0.55;


        const height =
            (
                27 +
                Math.random() * 28
            ) *
            centerBias;


        const width =
            2 +
            Math.random() * 1.7;


        // ======================================
        // Natural Lean
        // ======================================

        const lean =
            -13 +
            Math.random() * 26;


        const sway =
            1.4 +
            Math.random() * 2.6;


        // ======================================
        // Wind Speed
        // ======================================

        const duration =
            4.8 +
            Math.random() * 3.8;


        // Delay âm giúp mỗi cọng bắt đầu
        // ở một điểm animation khác nhau
        const delay =
            -Math.random() *
            duration;


        // ======================================
        // Color Tone
        // ======================================

        const tone =
            Math.floor(
                Math.random() * 4
            );


        blade.dataset.tone =
            tone;


        // ======================================
        // CSS Variables
        // ======================================

        blade.style.setProperty(
            "--blade-x",
            `${x}px`
        );

        blade.style.setProperty(
            "--blade-height",
            `${height}px`
        );

        blade.style.setProperty(
            "--blade-width",
            `${width}px`
        );

        blade.style.setProperty(
            "--blade-lean",
            `${lean}deg`
        );

        blade.style.setProperty(
            "--blade-sway",
            `${sway}deg`
        );

        blade.style.setProperty(
            "--blade-duration",
            `${duration}s`
        );

        blade.style.setProperty(
            "--blade-delay",
            `${delay}s`
        );

        blade.style.setProperty(
            "--blade-opacity",
            0.70 +
            Math.random() * 0.28
        );


        return blade;

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.element?.remove();

        this.element = null;

    }

}