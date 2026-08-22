/**
 * ==========================================
 * Aurora Engine
 * Luna Moth Manager
 * ------------------------------------------
 * Evening / night Luna Moth spawning.
 * Build 012
 * ==========================================
 */

class LunaMothManager {

    constructor(container) {

        this.container =
            container;

        this.running =
            false;

        this.moth =
            null;

        this.spawnTimer =
            null;

        this.phase =
            "NIGHT";


        this.activePhases =
            new Set([

                "DUSK",

                "NIGHT",

                "LATE_NIGHT",

                "BLUE_HOUR"

            ]);

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;


        this.running =
            true;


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
        // Leave Night
        // ======================================

        if (!isActive) {

            clearTimeout(
                this.spawnTimer
            );


            this.spawnTimer =
                null;


            /*
             * Con đang bay vẫn được
             * bay ra ngoài tự nhiên.
             */

            return;

        }


        // ======================================
        // Enter Dusk / Night
        // ======================================

        if (
            !wasActive &&
            isActive &&
            !this.moth &&
            !this.spawnTimer
        ) {

            this.scheduleFirstSpawn();

        }

    }


    // ==========================================
    // Compatibility
    // ==========================================

    setTimeProgress(
        progress = 0,
        phase = null,
        cycleProgress = 0
    ) {

        if (
            phase &&
            phase !== this.phase
        ) {

            this.setPhase(
                phase
            );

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


        let delay;


        if (
            this.phase === "DUSK"
        ) {

            /*
             * Đom đóm thức trước,
             * Luna Moth xuất hiện sau.
             */

            delay =
                1600 +
                Math.random() *
                1800;

        }
        else {

            delay =
                3000 +
                Math.random() *
                3500;

        }


        this.spawnTimer =
            setTimeout(
                () => {

                    this.spawnTimer =
                        null;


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
    // Next Visit
    // ==========================================

    scheduleSpawn() {

        if (!this.running) return;

        if (!this.isActivePhase()) return;

        if (this.moth) return;


        clearTimeout(
            this.spawnTimer
        );


        let delay;
        let chance;


        switch (this.phase) {


            case "DUSK":

                delay =
                    14000 +
                    Math.random() *
                    14000;

                chance =
                    0.55;

                break;


            case "NIGHT":

                delay =
                    16000 +
                    Math.random() *
                    19000;

                chance =
                    0.72;

                break;


            case "LATE_NIGHT":

                delay =
                    18000 +
                    Math.random() *
                    22000;

                chance =
                    0.58;

                break;


            case "BLUE_HOUR":

                delay =
                    22000 +
                    Math.random() *
                    22000;

                chance =
                    0.20;

                break;


            default:

                return;

        }


        this.spawnTimer =
            setTimeout(
                () => {

                    this.spawnTimer =
                        null;


                    if (
                        !this.running ||
                        !this.isActivePhase()
                    ) {

                        return;

                    }


                    if (
                        Math.random() <
                        chance
                    ) {

                        this.spawn();

                    }
                    else {

                        this.scheduleSpawn();

                    }

                },
                delay
            );

    }


    // ==========================================
    // Spawn
    // ==========================================

    spawn() {

        if (!this.running) return;

        if (!this.isActivePhase()) return;

        if (this.moth) return;


        const width =
            this.container
                .clientWidth;


        const height =
            this.container
                .clientHeight;


        // ======================================
        // Direction
        // ==========================================

        const direction =
            Math.random() < 0.5
                ? 1
                : -1;


        const x =
            direction > 0
                ? -90
                : width + 90;


        // ======================================
        // Height
        // ==========================================
        //
        // Luna Moth bay cao hơn
        // butterfly ban ngày một chút.
        // ======================================

        const y =
            height *
            (
                0.34 +
                Math.random() *
                0.28
            );


        // ======================================
        // Perspective
        // ==========================================

        const roll =
            Math.random();


        let scale;
        let speed;
        let opacity;


        if (
            roll < 0.32
        ) {

            // Far

            scale =
                0.58 +
                Math.random() *
                0.12;


            speed =
                0.27 +
                Math.random() *
                0.08;


            opacity =
                0.48 +
                Math.random() *
                0.12;

        }


        else if (
            roll < 0.84
        ) {

            // Mid

            scale =
                0.76 +
                Math.random() *
                0.16;


            speed =
                0.33 +
                Math.random() *
                0.10;


            opacity =
                0.66 +
                Math.random() *
                0.14;

        }


        else {

            // Near

            scale =
                0.96 +
                Math.random() *
                0.15;


            speed =
                0.40 +
                Math.random() *
                0.10;


            opacity =
                0.80 +
                Math.random() *
                0.12;

        }


        // ======================================
        // Create
        // ==========================================

        this.moth =
            new LunaMoth(
                this.container,
                {

                    x,

                    y,

                    direction,

                    scale,

                    speed,

                    opacity,


                    waveAmplitude:
                        14 +
                        Math.random() *
                        17,


                    waveSpeed:
                        0.008 +
                        Math.random() *
                        0.006,


                    driftAmplitude:
                        4 +
                        Math.random() *
                        7,


                    driftSpeed:
                        0.003 +
                        Math.random() *
                        0.004,


                    onDestroy: () => {

                        this.moth =
                            null;


                        if (
                            this.running &&
                            this.isActivePhase()
                        ) {

                            this.scheduleSpawn();

                        }

                    }

                }
            );


        this.moth.create();

        this.moth.start();

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running =
            false;


        clearTimeout(
            this.spawnTimer
        );


        this.spawnTimer =
            null;


        this.moth?.destroy();

        this.moth =
            null;

    }

}