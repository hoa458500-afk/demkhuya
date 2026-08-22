/**
 * ==========================================
 * Aurora Engine
 * Leaf Manager
 * ------------------------------------------
 * Dandelion Drift Manager
 *
 * Giữ tên LeafManager để Sky.js
 * không cần sửa.
 *
 * Build 004
 * ==========================================
 */

class LeafManager {

    constructor(container) {

        this.container =
            container;


        this.running =
            false;


        this.leaves =
            new Set();


        this.spawnTimer =
            null;


        this.phase =
            "NIGHT";


        // ======================================
        // Settings
        // ======================================

        /*
         * Có thể cùng lúc nhìn thấy
         * khoảng 8 hạt.
         */

        this.maxLeaves =
            8;


        this.activePhases =
            new Set([

                "SUNRISE",

                "MORNING",

                "DAY",

                "SUNSET"

            ]);

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;

        if (!this.container) return;


        this.running =
            true;


        if (
            this.isActivePhase()
        ) {

            this.scheduleFirstSpawn();

        }

    }


    // ==========================================
    // Start
    // ==========================================

    start() {

        if (!this.running) {

            this.init();

        }

    }


    // ==========================================
    // Phase
    // ==========================================

    setPhase(phase) {

        if (!phase) return;


        const oldActive =
            this.isActivePhase();


        this.phase =
            phase;


        const newActive =
            this.isActivePhase();


        if (!this.running) return;


        // ======================================
        // Leave Active Phase
        // ======================================

        if (!newActive) {

            clearTimeout(
                this.spawnTimer
            );


            this.spawnTimer =
                null;


            /*
             * Những hạt đang bay vẫn
             * được phép bay ra tự nhiên.
             */

            return;

        }


        // ======================================
        // Enter Active Phase
        // ======================================

        if (
            !oldActive &&
            newActive &&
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
    // Active?
    // ==========================================

    isActivePhase() {

        return this.activePhases.has(
            this.phase
        );

    }


    // ==========================================
    // First Visit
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

                    this.spawnTimer =
                        null;


                    if (!this.running) return;

                    if (!this.isActivePhase()) {

                        return;

                    }


                    this.spawnWave();

                    this.scheduleSpawn();

                },
                delay
            );

    }


    // ==========================================
    // Schedule
    // ==========================================

    scheduleSpawn() {

        if (!this.running) return;

        if (!this.isActivePhase()) return;


        clearTimeout(
            this.spawnTimer
        );


        let delay;


        switch (
            this.phase
        ) {


            case "SUNRISE":

                delay =
                    7000 +
                    Math.random() *
                    5000;

                break;


            case "MORNING":

                delay =
                    5000 +
                    Math.random() *
                    4500;

                break;


            case "DAY":

                delay =
                    6000 +
                    Math.random() *
                    5000;

                break;


            case "SUNSET":

                delay =
                    8500 +
                    Math.random() *
                    5500;

                break;


            default:

                return;

        }


        this.spawnTimer =
            setTimeout(
                () => {

                    this.spawnTimer =
                        null;


                    if (!this.running) return;

                    if (!this.isActivePhase()) {

                        return;

                    }


                    this.spawnWave();

                    this.scheduleSpawn();

                },
                delay
            );

    }


    // ==========================================
    // Spawn Wave
    // ==========================================

    spawnWave() {

        if (!this.running) return;

        if (!this.isActivePhase()) return;


        const available =
            this.maxLeaves -
            this.leaves.size;


        if (
            available <= 0
        ) {

            return;

        }


        /*
         * Mỗi làn gió:
         * 3 → 6 hạt.
         */

        const amount =
            Math.min(
                available,
                3 +
                Math.floor(
                    Math.random() *
                    4
                )
            );


        for (
            let i = 0;
            i < amount;
            i++
        ) {

            /*
             * Không xuất hiện cùng lúc.
             */

            const delay =
                i *
                (
                    380 +
                    Math.random() *
                    420
                );


            setTimeout(
                () => {

                    if (!this.running) return;

                    if (!this.isActivePhase()) {

                        return;

                    }


                    if (
                        this.leaves.size >=
                        this.maxLeaves
                    ) {

                        return;

                    }


                    this.spawn();

                },
                delay
            );

        }

    }


    // ==========================================
    // Spawn
    // ==========================================

    spawn() {

        if (!this.running) return;

        if (!this.container) return;


        if (
            this.leaves.size >=
            this.maxLeaves
        ) {

            return;

        }


        const width =
            this.container
                .clientWidth;


        const height =
            this.container
                .clientHeight;


        // ======================================
        // Direction
        // ======================================

        /*
         * Chủ yếu bay từ phải sang trái.
         *
         * 15% trường hợp ngược hướng
         * để đỡ máy móc.
         */

        const direction =
            Math.random() <
                0.85
                ? -1
                : 1;


        // ======================================
        // Start X
        // ======================================

        const x =
            direction < 0
                ? width +
                    40 +
                    Math.random() *
                    90
                : -130 -
                    Math.random() *
                    50;


        // ======================================
        // Start Y
        // ======================================

        /*
         * Bay chủ yếu ở nửa dưới
         * của bầu trời.
         */

        const y =
            height *
            (
                0.28 +
                Math.random() *
                0.38
            );


        // ======================================
        // Perspective
        // ======================================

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
                0.16;


            speed =
                0.23 +
                Math.random() *
                0.09;


            opacity =
                0.46 +
                Math.random() *
                0.14;

        }


        else if (
            roll < 0.82
        ) {

            // Trung

            scale =
                0.76 +
                Math.random() *
                0.18;


            speed =
                0.30 +
                Math.random() *
                0.12;


            opacity =
                0.66 +
                Math.random() *
                0.17;

        }


        else {

            // Gần

            scale =
                0.98 +
                Math.random() *
                0.20;


            speed =
                0.36 +
                Math.random() *
                0.12;


            opacity =
                0.80 +
                Math.random() *
                0.13;

        }


        // ======================================
        // Create Dandelion
        // ======================================

        let seed =
            null;


        seed =
            new Leaf(
                this.container,
                {

                    x,

                    y,

                    direction,

                    speed,

                    scale,

                    opacity,


                    /*
                     * Trôi xuống rất ít.
                     */

                    verticalSpeed:
                        0.015 +
                        Math.random() *
                        0.045,


                    /*
                     * Lượn lớn.
                     */

                    waveAmplitude:
                        15 +
                        Math.random() *
                        22,


                    waveSpeed:
                        0.008 +
                        Math.random() *
                        0.008,


                    /*
                     * Drift nhỏ hơn.
                     */

                    driftAmplitude:
                        4 +
                        Math.random() *
                        9,


                    driftSpeed:
                        0.004 +
                        Math.random() *
                        0.004,


                    onDestroy: () => {

                        if (seed) {

                            this.leaves.delete(
                                seed
                            );

                        }

                    }

                }
            );


        this.leaves.add(
            seed
        );


        seed.create();

        seed.start();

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


        for (
            const seed
            of this.leaves
        ) {

            seed.destroy();

        }


        this.leaves.clear();

    }

}