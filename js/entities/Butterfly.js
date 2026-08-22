/**
 * ==========================================
 * Aurora Engine
 * Butterfly Entity
 * ------------------------------------------
 * Natural anime butterfly flight.
 * Build 003
 * ==========================================
 */

class Butterfly {

    constructor(container, options = {}) {

        this.container = container;

        this.element = null;

        this.animationId = null;

        this.x =
            options.x ?? 0;

        this.baseY =
            options.y ?? 0;

        this.direction =
            options.direction ?? 1;

        this.speed =
            options.speed ?? 0.48;

        this.scale =
            options.scale ?? 1;

        this.opacity =
            options.opacity ?? 0.90;

        this.color =
            options.color ?? 0;

        this.onDestroy =
            options.onDestroy ?? null;


        this.lastTime = null;

        this.time =
            Math.random() *
            Math.PI *
            2;


        /*
         * Hai loại dao động khác nhau
         * giúp đường bay không giống sine đơn.
         */

        this.waveAmplitude =
            options.waveAmplitude ??
            26;

        this.waveSpeed =
            options.waveSpeed ??
            0.018;


        this.driftAmplitude =
            options.driftAmplitude ??
            11;

        this.driftSpeed =
            options.driftSpeed ??
            0.007;


        this.destroyed = false;

    }


    // ==========================================
    // Create
    // ==========================================

    create() {

        if (!this.container) return;

        if (this.element) return;


        const butterfly =
            document.createElement("div");


        butterfly.className =
            "aurora-butterfly-v2";


        butterfly.dataset.color =
            this.color;


        butterfly.setAttribute(
            "aria-hidden",
            "true"
        );


        // ======================================
        // Body
        // ======================================

        const body =
            document.createElement("span");


        body.className =
            "butterfly-v2-body";


        // ======================================
        // Antennae
        // ======================================

        const antennaLeft =
            document.createElement("span");


        antennaLeft.className =
            "butterfly-v2-antenna butterfly-v2-antenna-left";


        const antennaRight =
            document.createElement("span");


        antennaRight.className =
            "butterfly-v2-antenna butterfly-v2-antenna-right";


        // ======================================
        // Wings
        // ======================================

        const wingLeft =
            document.createElement("span");


        wingLeft.className =
            "butterfly-v2-wing butterfly-v2-wing-left";


        const wingRight =
            document.createElement("span");


        wingRight.className =
            "butterfly-v2-wing butterfly-v2-wing-right";


        butterfly.appendChild(
            wingLeft
        );


        butterfly.appendChild(
            wingRight
        );


        butterfly.appendChild(
            antennaLeft
        );


        butterfly.appendChild(
            antennaRight
        );


        butterfly.appendChild(
            body
        );


        // ======================================
        // Individual Wing Timing
        // ==========================================

        butterfly.style.setProperty(
            "--butterfly-flap-duration",
            `${
                0.20 +
                Math.random() *
                0.10
            }s`
        );


        butterfly.style.setProperty(
            "--butterfly-flap-delay",
            `${
                -Math.random() *
                0.3
            }s`
        );


        butterfly.style.opacity =
            this.opacity;


        this.container.appendChild(
            butterfly
        );


        this.element =
            butterfly;


        this.render(
            this.baseY,
            0
        );

    }


    // ==========================================
    // Start
    // ==========================================

    start() {

        if (!this.element) return;


        this.lastTime = null;


        this.animationId =
            requestAnimationFrame(
                timestamp =>
                    this.update(
                        timestamp
                    )
            );

    }


    // ==========================================
    // Update
    // ==========================================

    update(timestamp) {

        if (
            !this.element ||
            this.destroyed
        ) {

            return;

        }


        if (
            this.lastTime === null
        ) {

            this.lastTime =
                timestamp;

        }


        const delta =
            Math.min(
                2,
                (
                    timestamp -
                    this.lastTime
                ) /
                16.6667
            );


        this.lastTime =
            timestamp;


        // ======================================
        // Time
        // ==========================================

        this.time +=
            this.waveSpeed *
            delta;


        // ======================================
        // Horizontal Flight
        // ==========================================

        /*
         * Bướm đôi lúc hơi chậm lại
         * rồi tăng tốc nhẹ.
         */

        const speedVariation =
            0.84 +
            Math.sin(
                this.time * 0.52
            ) *
            0.16;


        this.x +=
            this.speed *
            speedVariation *
            this.direction *
            delta;


        // ======================================
        // Vertical Flight
        // ==========================================

        const wave =
            Math.sin(
                this.time
            ) *
            this.waveAmplitude;


        const smallWave =
            Math.sin(
                this.time *
                2.15 +
                1.7
            ) *
            (
                this.waveAmplitude *
                0.22
            );


        const drift =
            Math.sin(
                timestamp *
                this.driftSpeed *
                0.01
            ) *
            this.driftAmplitude;


        const y =
            this.baseY +
            wave +
            smallWave +
            drift;


        // ======================================
        // Flight Tilt
        // ==========================================

        const tilt =
            Math.cos(
                this.time
            ) *
            7;


        this.render(
            y,
            tilt
        );


        // ======================================
        // Screen Exit
        // ==========================================

        const width =
            this.container
                .clientWidth;


        if (
            this.direction > 0 &&
            this.x >
                width + 100
        ) {

            this.destroy();

            return;

        }


        if (
            this.direction < 0 &&
            this.x < -100
        ) {

            this.destroy();

            return;

        }


        this.animationId =
            requestAnimationFrame(
                nextTimestamp =>
                    this.update(
                        nextTimestamp
                    )
            );

    }


    // ==========================================
    // Render
    // ==========================================

    render(
        y,
        tilt
    ) {

        if (!this.element) return;


        this.element.style.transform =
            `
            translate3d(
                ${this.x}px,
                ${y}px,
                0
            )

            scaleX(
                ${this.direction}
            )

            rotate(
                ${tilt}deg
            )

            scale(
                ${this.scale}
            )
            `;

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        if (this.destroyed) return;


        this.destroyed = true;


        cancelAnimationFrame(
            this.animationId
        );


        this.animationId = null;

        this.lastTime = null;


        this.element?.remove();

        this.element = null;


        this.onDestroy?.();

    }

}