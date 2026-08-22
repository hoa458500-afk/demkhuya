/**
 * ==========================================
 * Aurora Engine
 * Bird Entity
 * ------------------------------------------
 * Natural anime silhouette bird.
 * Build 003
 * ==========================================
 */

class Bird {

    constructor(container, options = {}) {

        this.container = container;

        this.element = null;

        this.animationId = null;

        this.x =
            options.x ?? -100;

        this.baseY =
            options.y ?? 200;

        this.direction =
            options.direction ?? 1;

        this.speed =
            options.speed ?? 1.15;

        this.scale =
            options.scale ?? 1;

        this.opacity =
            options.opacity ?? 0.88;

        this.waveAmplitude =
            options.waveAmplitude ?? 14;

        this.waveSpeed =
            options.waveSpeed ?? 0.018;

        this.onDestroy =
            options.onDestroy ?? null;

        this.lastTime = null;

        this.time =
            Math.random() *
            Math.PI *
            2;

        this.destroyed = false;

    }


    // ==========================================
    // Create
    // ==========================================

    create() {

        if (!this.container) return;
        if (this.element) return;


        const bird =
            document.createElement("div");

        bird.className =
            "aurora-bird-v2";

        bird.setAttribute(
            "aria-hidden",
            "true"
        );


        // ======================================
        // Tail
        // ======================================

        const tail =
            document.createElement("span");

        tail.className =
            "bird-v2-tail";


        // ======================================
        // Body
        // ======================================

        const body =
            document.createElement("span");

        body.className =
            "bird-v2-body";


        // ======================================
        // Head
        // ======================================

        const head =
            document.createElement("span");

        head.className =
            "bird-v2-head";


        const beak =
            document.createElement("span");

        beak.className =
            "bird-v2-beak";


        head.appendChild(
            beak
        );


        // ======================================
        // Wings
        // ======================================

        const leftWing =
            document.createElement("span");

        leftWing.className =
            "bird-v2-wing bird-v2-wing-left";


        const rightWing =
            document.createElement("span");

        rightWing.className =
            "bird-v2-wing bird-v2-wing-right";


        bird.appendChild(
            tail
        );

        bird.appendChild(
            body
        );

        bird.appendChild(
            leftWing
        );

        bird.appendChild(
            rightWing
        );

        bird.appendChild(
            head
        );


        bird.style.opacity =
            this.opacity;


        bird.style.setProperty(
            "--bird-scale",
            this.scale
        );


        /*
         * Mỗi con đập cánh hơi khác nhau.
         */

        bird.style.setProperty(
            "--bird-flap-duration",
            `${
                0.48 +
                Math.random() *
                0.18
            }s`
        );


        bird.style.setProperty(
            "--bird-flap-delay",
            `${
                -Math.random() *
                0.6
            }s`
        );


        this.container.appendChild(
            bird
        );


        this.element =
            bird;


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
                    this.update(timestamp)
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
                2.2,
                (
                    timestamp -
                    this.lastTime
                ) /
                16.6667
            );


        this.lastTime =
            timestamp;


        // ======================================
        // Horizontal
        // ======================================

        this.x +=
            this.speed *
            this.direction *
            delta;


        // ======================================
        // Natural Flight Wave
        // ======================================

        this.time +=
            this.waveSpeed *
            delta;


        const mainWave =
            Math.sin(
                this.time
            ) *
            this.waveAmplitude;


        const secondWave =
            Math.sin(
                this.time *
                0.42 +
                1.4
            ) *
            (
                this.waveAmplitude *
                0.32
            );


        const y =
            this.baseY +
            mainWave +
            secondWave;


        // ======================================
        // Body Tilt
        // ======================================

        const tilt =
            Math.cos(
                this.time
            ) * 4.5;


        this.render(
            y,
            tilt
        );


        // ======================================
        // Screen Exit
        // ======================================

        const width =
            this.container
                .clientWidth;


        if (
            this.direction > 0 &&
            this.x > width + 140
        ) {

            this.destroy();
            return;

        }


        if (
            this.direction < 0 &&
            this.x < -140
        ) {

            this.destroy();
            return;

        }


        this.animationId =
            requestAnimationFrame(
                nextTime =>
                    this.update(nextTime)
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