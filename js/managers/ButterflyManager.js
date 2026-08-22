/**
 * ==========================================
 * Aurora Engine
 * Butterfly Manager
 * ------------------------------------------
 * Natural daylight butterfly spawning.
 * Build 003
 * ==========================================
 */

class ButterflyManager {

    constructor(container) {

        this.container =
            container;

        this.running = false;

        this.butterfly = null;

        this.spawnTimer = null;

        this.phase =
            "NIGHT";


        this.activePhases =
            new Set([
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
        // Leave Morning / Day
        // ==========================================

        if (!isActive) {

            clearTimeout(
                this.spawnTimer
            );


            this.spawnTimer = null;


            /*
             * Không destroy bướm đang bay.
             *
             * Nó được phép bay ra khỏi
             * màn hình tự nhiên.
             */

            return;

        }


        // ======================================
        // Enter Morning
        // ==========================================

        if (
            !wasActive &&
            isActive &&
            !this.butterfly &&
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

        /*
         * Nếu Sky.js có gọi hàm này
         * thì vẫn tương thích.
         */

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
    // Active?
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


        /*
         * Bướm xuất hiện sau khi
         * buổi sáng ổn định một chút.
         */

        const delay =
            2200 +
            Math.random() *
            2800;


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
    // Next Spawn
    // ==========================================

    scheduleSpawn() {

        if (!this.running) return;

        if (!this.isActivePhase()) return;

        if (this.butterfly) return;


        clearTimeout(
            this.spawnTimer
        );


        let delay;


        switch (this.phase) {


            case "MORNING":

                delay =
                    11000 +
                    Math.random() *
                    13000;

                break;


            case "DAY":

                delay =
                    13000 +
                    Math.random() *
                    17000;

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


                    /*
                     * Không phải timer nào
                     * cũng nhất thiết có bướm.
                     *
                     * Giữ cảm giác hiếm.
                     */

                    if (
                        Math.random() <
                        0.78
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

        if (this.butterfly) return;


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
            Math.random() <
                0.5
                ? 1
                : -1;


        const x =
            direction > 0
                ? -70
                : width + 70;


        // ======================================
        // Height
        // ==========================================

        /*
         * Chủ yếu quanh vùng hoa/cỏ,
         * nhưng thỉnh thoảng bay cao hơn.
         */

        const y =
            height *
            (
                0.62 +
                Math.random() *
                0.17
            );


        // ======================================
        // Distance / Perspective
        // ==========================================

        const roll =
            Math.random();


        let scale;
        let speed;
        let opacity;


        if (
            roll < 0.30
        ) {

            // Xa

            scale =
                0.55 +
                Math.random() *
                0.12;


            speed =
                0.32 +
                Math.random() *
                0.10;


            opacity =
                0.52 +
                Math.random() *
                0.12;

        }


        else if (
            roll < 0.82
        ) {

            // Trung

            scale =
                0.72 +
                Math.random() *
                0.16;


            speed =
                0.40 +
                Math.random() *
                0.14;


            opacity =
                0.72 +
                Math.random() *
                0.14;

        }


        else {

            // Gần

            scale =
                0.92 +
                Math.random() *
                0.14;


            speed =
                0.48 +
                Math.random() *
                0.15;


            opacity =
                0.86 +
                Math.random() *
                0.10;

        }


        // ======================================
        // Create
        // ==========================================

        this.butterfly =
            new Butterfly(
                this.container,
                {

                    x,

                    y,

                    direction,

                    scale,

                    speed,

                    opacity,


                    color:
                        Math.floor(
                            Math.random() *
                            4
                        ),


                    waveAmplitude:
                        15 +
                        Math.random() *
                        18,


                    waveSpeed:
                        0.012 +
                        Math.random() *
                        0.009,


                    driftAmplitude:
                        5 +
                        Math.random() *
                        8,


                    driftSpeed:
                        0.006 +
                        Math.random() *
                        0.005,


                    onDestroy: () => {

                        this.butterfly =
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


        this.butterfly.create();

        this.butterfly.start();

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running = false;


        clearTimeout(
            this.spawnTimer
        );


        this.spawnTimer =
            null;


        this.butterfly?.destroy();


        this.butterfly =
            null;

    }

}