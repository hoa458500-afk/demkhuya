/**
 * ==========================================
 * Aurora Engine
 * Cat Entity
 * ------------------------------------------
 * Foreground wandering cat.
 * Build 001
 * ==========================================
 */

class Cat {

    constructor(container, options = {}) {

        this.container = container;

        this.element = null;

        this.animationId = null;
        this.pauseTimer = null;

        this.x = options.x ?? 0;
        this.y = options.y ?? 0;

        this.direction =
            options.direction ?? 1;

        this.speed =
            options.speed ?? 0.65;

        this.scale =
            options.scale ?? 1;

        this.tone =
            options.tone ?? 0;

        this.lastTime = null;

        this.paused = false;

        this.hasPaused = false;

        this.pauseAt =
            options.pauseAt ?? 0.5;

        this.onDestroy =
            options.onDestroy ?? null;

        this.destroyed = false;

    }


    // ==========================================
    // Create
    // ==========================================

    create() {

        if (!this.container) return;

        if (this.element) return;


        const cat =
            document.createElement("div");

        cat.className =
            "aurora-cat";

        cat.dataset.tone =
            this.tone;

        cat.setAttribute(
            "aria-hidden",
            "true"
        );


        // ======================================
        // Tail
        // ======================================

        const tail =
            document.createElement("span");

        tail.className =
            "cat-tail";


        // ======================================
        // Body
        // ======================================

        const body =
            document.createElement("span");

        body.className =
            "cat-body";


        // ======================================
        // Head
        // ======================================

        const head =
            document.createElement("span");

        head.className =
            "cat-head";


        // Ears

        const earLeft =
            document.createElement("span");

        earLeft.className =
            "cat-ear cat-ear-left";


        const earRight =
            document.createElement("span");

        earRight.className =
            "cat-ear cat-ear-right";


        head.appendChild(
            earLeft
        );

        head.appendChild(
            earRight
        );


        // ======================================
        // Legs
        // ======================================

        for (
            let i = 0;
            i < 4;
            i++
        ) {

            const leg =
                document.createElement("span");

            leg.className =
                `cat-leg cat-leg-${i + 1}`;

            cat.appendChild(
                leg
            );

        }


        cat.appendChild(
            tail
        );

        cat.appendChild(
            body
        );

        cat.appendChild(
            head
        );


        this.container.appendChild(
            cat
        );


        this.element = cat;

        this.render();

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


        if (this.lastTime === null) {

            this.lastTime =
                timestamp;

        }


        const delta =
            Math.min(
                2.5,
                (
                    timestamp -
                    this.lastTime
                ) /
                16.6667
            );


        this.lastTime =
            timestamp;


        // ======================================
        // Walking
        // ======================================

        if (!this.paused) {

            this.x +=
                this.speed *
                this.direction *
                delta;

        }


        this.render();


        // ======================================
        // Pause somewhere in middle
        // ======================================

        if (
            !this.hasPaused &&
            !this.paused &&
            this.shouldPause()
        ) {

            this.pause();

        }


        // ======================================
        // Screen Exit
        // ======================================

        const width =
            this.container.clientWidth;


        if (
            this.direction > 0 &&
            this.x > width + 120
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
    // Pause Position
    // ==========================================

    shouldPause() {

        const width =
            this.container.clientWidth;


        if (this.direction > 0) {

            return (
                this.x >=
                width *
                this.pauseAt
            );

        }


        return (
            this.x <=
            width *
            this.pauseAt
        );

    }


    // ==========================================
    // Pause
    // ==========================================

    pause() {

        if (
            this.paused ||
            this.hasPaused
        ) {

            return;

        }


        this.paused = true;

        this.hasPaused = true;


        this.element?.classList.add(
            "cat-paused"
        );


        const duration =
            2500 +
            Math.random() *
            2500;


        this.pauseTimer =
            setTimeout(
                () => {

                    this.paused = false;

                    this.pauseTimer = null;


                    this.element?.classList.remove(
                        "cat-paused"
                    );

                },
                duration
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

            scaleX(
                ${this.direction}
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


        clearTimeout(
            this.pauseTimer
        );


        this.animationId = null;

        this.pauseTimer = null;

        this.lastTime = null;


        this.element?.remove();

        this.element = null;


        this.onDestroy?.();

    }

}