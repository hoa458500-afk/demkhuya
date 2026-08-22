/**
 * ==========================================
 * Aurora Engine
 * Leaf Entity
 * ------------------------------------------
 * Dandelion Seed
 *
 * Giữ tên class Leaf để tương thích
 * với hệ thống Aurora hiện tại.
 *
 * Build 004
 * ==========================================
 */

class Leaf {

    constructor(
        container,
        options = {}
    ) {

        this.container =
            container;


        this.element =
            null;


        this.animationId =
            null;


        this.destroyed =
            false;


        this.lastTime =
            null;


        // ======================================
        // Position
        // ======================================

        this.x =
            options.x ??
            0;


        this.baseY =
            options.y ??
            200;


        this.y =
            this.baseY;


        // ======================================
        // Direction
        // ======================================

        /*
         * -1 = phải → trái
         *  1 = trái → phải
         */

        this.direction =
            options.direction ??
            -1;


        // ======================================
        // Speed
        // ======================================

        this.speed =
            options.speed ??
            0.35;


        this.verticalSpeed =
            options.verticalSpeed ??
            0.04;


        // ======================================
        // Floating
        // ======================================

        this.waveAmplitude =
            options.waveAmplitude ??
            22;


        this.waveSpeed =
            options.waveSpeed ??
            0.012;


        this.driftAmplitude =
            options.driftAmplitude ??
            9;


        this.driftSpeed =
            options.driftSpeed ??
            0.006;


        // ======================================
        // Visual
        // ======================================

        this.scale =
            options.scale ??
            1;


        this.opacity =
            options.opacity ??
            0.88;


        this.rotation =
            Math.random() *
            360;


        this.rotationSpeed =
            options.rotationSpeed ??
            (
                (
                    Math.random() < 0.5
                        ? -1
                        : 1
                )
                *
                (
                    0.08 +
                    Math.random() *
                    0.16
                )
            );


        // ======================================
        // Clock
        // ======================================

        this.time =
            Math.random() *
            Math.PI *
            2;


        // ======================================
        // Callback
        // ======================================

        this.onDestroy =
            options.onDestroy ??
            null;

    }


    // ==========================================
    // Create
    // ==========================================

    create() {

        if (!this.container) return;

        if (this.element) return;


        const seed =
            document.createElement(
                "div"
            );


        seed.className =
            "aurora-dandelion";


        seed.setAttribute(
            "aria-hidden",
            "true"
        );


        // ======================================
        // Seed Body
        // ======================================

        const body =
            document.createElement(
                "span"
            );


        body.className =
            "dandelion-seed-body";


        // ======================================
        // Stem
        // ======================================

        const stem =
            document.createElement(
                "span"
            );


        stem.className =
            "dandelion-seed-stem";


        // ======================================
        // Crown
        // ======================================

        const crown =
            document.createElement(
                "span"
            );


        crown.className =
            "dandelion-seed-crown";


        // ======================================
        // Fine Hairs
        // ======================================

        const hairCount =
            9;


        for (
            let i = 0;
            i < hairCount;
            i++
        ) {

            const hair =
                document.createElement(
                    "span"
                );


            hair.className =
                "dandelion-hair";


            const angle =
                -75 +
                (
                    i /
                    (
                        hairCount -
                        1
                    )
                ) *
                150;


            hair.style.setProperty(
                "--hair-angle",
                `${angle}deg`
            );


            crown.appendChild(
                hair
            );

        }


        seed.appendChild(
            crown
        );


        seed.appendChild(
            stem
        );


        seed.appendChild(
            body
        );


        seed.style.opacity =
            this.opacity;


        this.container.appendChild(
            seed
        );


        this.element =
            seed;


        this.render();

    }


    // ==========================================
    // Start
    // ==========================================

    start() {

        if (!this.element) return;


        this.lastTime =
            null;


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
        // Clock
        // ======================================

        this.time +=
            this.waveSpeed *
            delta;


        // ======================================
        // Horizontal Drift
        // ======================================

        const speedVariation =
            0.72 +
            Math.sin(
                this.time *
                0.56
            ) *
            0.18;


        this.x +=
            this.speed *
            this.direction *
            speedVariation *
            delta;


        // ======================================
        // Vertical Floating
        // ======================================

        this.baseY +=
            this.verticalSpeed *
            delta;


        const wave =
            Math.sin(
                this.time
            ) *
            this.waveAmplitude;


        const smallWave =
            Math.sin(
                this.time *
                2.1 +
                0.8
            ) *
            (
                this.waveAmplitude *
                0.18
            );


        const slowDrift =
            Math.sin(
                timestamp *
                this.driftSpeed *
                0.01
            ) *
            this.driftAmplitude;


        this.y =
            this.baseY +
            wave +
            smallWave +
            slowDrift;


        // ======================================
        // Rotation
        // ======================================

        this.rotation +=
            this.rotationSpeed *
            delta;


        this.render();


        // ======================================
        // Screen Exit
        // ======================================

        const width =
            this.container
                .clientWidth;


        const height =
            this.container
                .clientHeight;


        if (
            this.direction < 0 &&
            this.x < -100
        ) {

            this.destroy();

            return;

        }


        if (
            this.direction > 0 &&
            this.x > width + 100
        ) {

            this.destroy();

            return;

        }


        if (
            this.y >
            height + 120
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

    render() {

        if (!this.element) return;


        this.element.style.transform =
            `
            translate3d(
                ${this.x}px,
                ${this.y}px,
                0
            )

            rotate(
                ${this.rotation}deg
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


        this.destroyed =
            true;


        cancelAnimationFrame(
            this.animationId
        );


        this.animationId =
            null;


        this.element?.remove();


        this.element =
            null;


        this.onDestroy?.(
            this
        );

    }

}