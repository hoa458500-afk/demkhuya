/**
 * ==========================================
 * Aurora Engine
 * Luna Moth Entity
 * ------------------------------------------
 * Natural poetic night moth.
 * Build 012
 * ==========================================
 */

class LunaMoth {

    constructor(container, options = {}) {

        this.container = container;

        /*
         * Tương thích nếu code cũ từng truyền
         * callback trực tiếp vào constructor.
         */
        if (typeof options === "function") {

            options = {
                onDestroy: options
            };

        }


        this.element = null;

        this.animationId = null;

        this.destroyed = false;

        this.lastTime = null;


        // ======================================
        // Position
        // ======================================

        this.x =
            options.x ?? -90;

        this.baseY =
            options.y ?? 220;

        this.direction =
            options.direction ?? 1;


        // ======================================
        // Flight
        // ======================================

        this.speed =
            options.speed ?? 0.36;

        this.scale =
            options.scale ?? 1;

        this.opacity =
            options.opacity ?? 0.82;


        this.waveAmplitude =
            options.waveAmplitude ?? 24;

        this.waveSpeed =
            options.waveSpeed ?? 0.010;


        this.driftAmplitude =
            options.driftAmplitude ?? 10;

        this.driftSpeed =
            options.driftSpeed ?? 0.004;


        this.phase =
            Math.random() *
            Math.PI *
            2;


        this.onDestroy =
            options.onDestroy ?? null;

    }


    // ==========================================
    // Create
    // ==========================================

    create() {

        if (!this.container) return;

        if (this.element) return;


        const moth =
            document.createElement("div");


        moth.className =
            "aurora-luna-moth-v2";


        moth.setAttribute(
            "aria-hidden",
            "true"
        );


        // ======================================
        // Wings
        // ======================================

        const wingLeft =
            document.createElement("span");

        wingLeft.className =
            "luna-v2-wing luna-v2-wing-left";


        const wingRight =
            document.createElement("span");

        wingRight.className =
            "luna-v2-wing luna-v2-wing-right";


        // ======================================
        // Body
        // ======================================

        const body =
            document.createElement("span");

        body.className =
            "luna-v2-body";


        // ======================================
        // Head
        // ======================================

        const head =
            document.createElement("span");

        head.className =
            "luna-v2-head";


        // ======================================
        // Antennae
        // ======================================

        const antennaLeft =
            document.createElement("span");

        antennaLeft.className =
            "luna-v2-antenna luna-v2-antenna-left";


        const antennaRight =
            document.createElement("span");

        antennaRight.className =
            "luna-v2-antenna luna-v2-antenna-right";


        // ======================================
        // Long Wing Tails
        // ======================================

        const tailLeft =
            document.createElement("span");

        tailLeft.className =
            "luna-v2-tail luna-v2-tail-left";


        const tailRight =
            document.createElement("span");

        tailRight.className =
            "luna-v2-tail luna-v2-tail-right";


        moth.appendChild(
            wingLeft
        );

        moth.appendChild(
            wingRight
        );

        moth.appendChild(
            tailLeft
        );

        moth.appendChild(
            tailRight
        );

        moth.appendChild(
            body
        );

        moth.appendChild(
            head
        );

        moth.appendChild(
            antennaLeft
        );

        moth.appendChild(
            antennaRight
        );


        // ======================================
        // Individual Timing
        // ======================================

        moth.style.setProperty(
            "--luna-flap-duration",
            `${
                0.78 +
                Math.random() *
                0.24
            }s`
        );


        moth.style.setProperty(
            "--luna-flap-delay",
            `${
                -Math.random() *
                1.2
            }s`
        );


        moth.style.opacity =
            this.opacity;


        this.container.appendChild(
            moth
        );


        this.element =
            moth;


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
        // Flight Clock
        // ======================================

        this.phase +=
            this.waveSpeed *
            delta;


        // ======================================
        // Speed Variation
        // ======================================
        //
        // Có lúc bay chậm / thả cánh,
        // rồi tăng tốc trở lại.
        // ======================================

        const glide =
            0.80 +
            Math.sin(
                this.phase * 0.55
            ) *
            0.20;


        this.x +=
            this.speed *
            glide *
            this.direction *
            delta;


        // ======================================
        // Vertical Wave
        // ======================================

        const largeWave =
            Math.sin(
                this.phase
            ) *
            this.waveAmplitude;


        const smallWave =
            Math.sin(
                this.phase *
                1.75 +
                1.1
            ) *
            (
                this.waveAmplitude *
                0.25
            );


        const slowDrift =
            Math.sin(
                timestamp *
                this.driftSpeed *
                0.01 +
                this.phase
            ) *
            this.driftAmplitude;


        const y =
            this.baseY +
            largeWave +
            smallWave +
            slowDrift;


        // ======================================
        // Tilt
        // ======================================

        const tilt =
            Math.cos(
                this.phase
            ) *
            5.5;


        this.render(
            y,
            tilt
        );


        // ======================================
        // Exit
        // ======================================

        const width =
            this.container
                .clientWidth;


        if (
            this.direction > 0 &&
            this.x >
                width + 120
        ) {

            this.destroy();

            return;

        }


        if (
            this.direction < 0 &&
            this.x < -120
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


        this.onDestroy?.(
            this
        );

    }

}