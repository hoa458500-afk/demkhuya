/**
 * ==========================================
 * Aurora Engine
 * Global Configuration
 * ==========================================
 */

window.AURORA_CONFIG = {

    // ==========================================
    // Stage
    // ==========================================

    stageRatio: 16 / 9,


    // ==========================================
    // Intro
    // ==========================================

    intro: {

        openDuration: 1000,

        switchDelay: 520

    },

    // ==========================================
// Message
// ==========================================

message: {

    /*
     * Thời gian message xuất hiện
     * trước khi chuyển sang bầu trời.
     */

    duration: 2600,

    fadeDuration: 700,

    delay: 250

},

    // ==========================================
    // Time Cycle
    // ==========================================

    cycle: {

        /*
         * TEST:
         * 48 giây / vòng.
         *
         * Sau khi hoàn thiện có thể tăng:
         *
         * 180000 = 3 phút
         * 300000 = 5 phút
         */

        totalDuration: 48000

    },


    // ==========================================
    // Phases
    // ==========================================

    phases: [

        {

            name: "DAY",

            className: "phase-day",

            from: 0.00,

            to: 0.27

        },

        {

            name: "SUNSET",

            className: "phase-sunset",

            from: 0.27,

            to: 0.48

        },

        {

            name: "NIGHT",

            className: "phase-night",

            from: 0.48,

            to: 0.82

        },

        {

            name: "BLUE_HOUR",

            className: "phase-bluehour",

            from: 0.82,

            to: 1.00

        }

    ],

    // ==========================================
// Gift Particles
// ==========================================

particles: {

    count: 45,

    duration: 2600,

    minSize: 3,

    maxSize: 8,

    speedMin: 1,

    speedMax: 3,

    colors: [

        "#fff7d6",

        "#ffe6a7",

        "#ffd76f",

        "#f6c453",

        "#ffffff"

    ]

},

    // ==========================================
    // Stars
    // ==========================================

    stars: {

        count: 52

    },


    // ==========================================
    // Moon
    // ==========================================

    moon: {

        /*
         * Mặt trăng nhỏ hơn.
         */

        size: 72

    },


    // ==========================================
    // Clouds
    // ==========================================

    clouds: {

        count: 7,

        minDuration: 55,

        maxDuration: 95

    },


    // ==========================================
    // Milky Way
    // ==========================================

    milkyWay: {

        opacityNight: 0.68,

        opacityBlueHour: 0.15

    },


    // ==========================================
    // Shooting Stars
    // ==========================================

    shootingStars: {

        minDelay: 6500,

        maxDelay: 13000,

        chance: 0.72,

        durationMin: 650,

        durationMax: 950

    }

};


/**
 * ==========================================
 * Legacy Compatibility
 * ==========================================
 *
 * Một số file cũ của Aurora đang dùng:
 *
 * CONFIG.xxx
 *
 * Trong khi hệ thống mới dùng:
 *
 * AURORA_CONFIG.xxx
 *
 * Alias này cho phép cả hai cùng hoạt động.
 * ==========================================
 */

window.CONFIG =
    window.AURORA_CONFIG;