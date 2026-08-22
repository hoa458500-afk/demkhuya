/**
 * ==========================================
 * Aurora Engine
 * Bird Manager
 * ------------------------------------------
 * Natural daylight bird spawning.
 * Build 003
 * ==========================================
 */

class BirdManager {

    constructor(container) {

        this.container =
            container;

        this.running = false;

        this.bird = null;

        this.spawnTimer = null;

        this.phase = "NIGHT";


        this.activePhases =
            new Set([
                "SUNRISE",
                "MORNING",
                "DAY"
            ]);

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;

        this.running = true;


        if (
            this.isActivePhase()
        ) {

            this.scheduleFirstSpawn();

        }

    }


    // ==========================================
    // Phase
    // ==========================================

    setPhase(phase) {

        if (!phase) return;


        const wasActive =
            this.isActivePhase();


        this.phase =
            phase;


        const isActive =
            this.isActivePhase();


        if (!this.running) return;


        // ======================================
        // Leave Daylight
        // ======================================

        if (!isActive) {

            clearTimeout(
                this.spawnTimer
            );

            this.spawnTimer = null;

            return;

        }


        // ======================================
        // Enter Sunrise
        // ======================================

        if (
            !wasActive &&
            isActive &&
            !this.bird &&
            !this.spawnTimer
        ) {

            this.scheduleFirstSpawn();

        }

    }


    // ==========================================
    // Active
    // ==========================================

    isActivePhase() {

        return this.activePhases.has(
            this.phase
        );

    }


    // ==========================================
    // First Spawn
    // ==========================================

    scheduleFirstSpawn() {

        if (!this.running) return;
        if (!this.isActivePhase()) return;


        clearTimeout(
            this.spawnTimer
        );


        const delay =
            1800 +
            Math.random() *
            2200;


        this.spawnTimer =
            setTimeout(
                () => {

                    this.spawnTimer = null;


                    if (
                        !this.running ||
                        !this.isActivePhase()
                    ) {

                        return;

                    }


                    this.spawn();

                },
                delay
            );

    }


    // ==========================================
    // Next Spawn
    // ==========================================

    scheduleSpawn() {

        if (!this.running) return;
        if (!this.isActivePhase()) return;
        if (this.bird) return;


        clearTimeout(
            this.spawnTimer
        );


        let delay;


        switch (this.phase) {

            case "SUNRISE":

                delay =
                    10000 +
                    Math.random() *
                    9000;

                break;


            case "MORNING":

                delay =
                    12000 +
                    Math.random() *
                    12000;

                break;


            case "DAY":

                delay =
                    15000 +
                    Math.random() *
                    15000;

                break;


            default:

                return;

        }


        this.spawnTimer =
            setTimeout(
                () => {

                    this.spawnTimer = null;


                    if (
                        !this.running ||
                        !this.isActivePhase()
                    ) {

                        return;

                    }


                    this.spawn();

                },
                delay
            );

    }


    // ==========================================
    // Spawn
    // ==========================================

    spawn() {

        if (!this.running) return;

        if (
            !this.isActivePhase()
        ) {

            return;

        }

        if (this.bird) return;


        const width =
            this.container
                .clientWidth;


        const height =
            this.container
                .clientHeight;


        // ======================================
        // Direction
        // ======================================

        const direction =
            Math.random() < 0.5
                ? 1
                : -1;


        const x =
            direction > 0
                ? -120
                : width + 120;


        // ======================================
        // Height
        // ======================================

        /*
         * Chủ yếu bay ở 18–42%
         * bầu trời.
         */

        const y =
            height *
            (
                0.17 +
                Math.random() *
                0.25
            );


        // ======================================
        // Perspective
        // ======================================

        const distanceRoll =
            Math.random();


        let scale;
        let opacity;
        let speed;


        if (
            distanceRoll < 0.35
        ) {

            // Xa

            scale =
                0.58 +
                Math.random() *
                0.12;

            opacity =
                0.55 +
                Math.random() *
                0.12;

            speed =
                0.72 +
                Math.random() *
                0.22;

        }

        else if (
            distanceRoll < 0.82
        ) {

            // Trung

            scale =
                0.78 +
                Math.random() *
                0.17;

            opacity =
                0.72 +
                Math.random() *
                0.15;

            speed =
                0.92 +
                Math.random() *
                0.28;

        }

        else {

            // Gần

            scale =
                1.02 +
                Math.random() *
                0.16;

            opacity =
                0.88 +
                Math.random() *
                0.10;

            speed =
                1.20 +
                Math.random() *
                0.28;

        }


        // ======================================
        // Bird
        // ======================================

        this.bird =
            new Bird(
                this.container,
                {

                    x,

                    y,

                    direction,

                    scale,

                    opacity,

                    speed,

                    waveAmplitude:
                        7 +
                        Math.random() *
                        10,

                    waveSpeed:
                        0.012 +
                        Math.random() *
                        0.010,


                    onDestroy: () => {

                        this.bird = null;


                        if (
                            this.running &&
                            this.isActivePhase()
                        ) {

                            this.scheduleSpawn();

                        }

                    }

                }
            );


        this.bird.create();

        this.bird.start();

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running = false;


        clearTimeout(
            this.spawnTimer
        );


        this.spawnTimer = null;


        this.bird?.destroy();

        this.bird = null;

    }

}