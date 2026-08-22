/**
 * ==========================================
 * Aurora 5.0
 * Time Engine
 * ------------------------------------------
 * Full Day / Night Cycle
 * Build 003
 * ==========================================
 */

class TimeEngine {

    constructor() {

        /*
         * cycleProgress
         *
         * 0 → 1
         *
         * Đây là vị trí thật trong
         * toàn bộ chu kỳ ngày / đêm.
         */

        this.cycleProgress = 0;


        /*
         * progress
         *
         * Đây vẫn là giá trị ánh sáng
         * mà toàn bộ Aurora đang sử dụng.
         *
         * NIGHT = 0
         * DAY   = 1
         * NIGHT = 0
         */

        this.progress = 0;


        // 6 phút cho một chu kỳ hoàn chỉnh
        this.duration = 360;


        this.running = false;

        this.lastTime = 0;

        this.animationId = null;


        this.phase = "NIGHT";

        this.previousPhase = null;


        this.onPhaseChange = null;

        this.onUpdate = null;

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;


        this.running = true;


        this.lastTime =
            performance.now();


        this.progress =
            this.getLightProgress(
                this.cycleProgress
            );


        this.updatePhase();


        /*
         * Gửi trạng thái đầu tiên ngay
         * khi TimeEngine khởi động.
         */

        this.onUpdate?.(
            this.progress,
            this.phase,
            this.cycleProgress
        );


        this.animationId =
            requestAnimationFrame(
                this.update.bind(this)
            );

    }


    // ==========================================
    // Update
    // ==========================================

    update(now) {

        if (!this.running) return;


        /*
         * Giới hạn delta để tránh
         * tab inactive làm thời gian nhảy mạnh.
         */

        const delta =
            Math.min(
                0.25,
                (
                    now -
                    this.lastTime
                ) / 1000
            );


        this.lastTime = now;


        // ======================================
        // Full Cycle
        // ======================================

        this.cycleProgress +=
            delta /
            this.duration;


        if (
            this.cycleProgress >= 1
        ) {

            /*
             * Giữ phần dư thay vì
             * reset thẳng bằng 0.
             */

            this.cycleProgress %= 1;

        }


        // ======================================
        // Lighting Progress
        // ======================================

        this.progress =
            this.getLightProgress(
                this.cycleProgress
            );


        // ======================================
        // Phase
        // ======================================

        this.updatePhase();


        // ======================================
        // Update World
        // ======================================

        this.onUpdate?.(
            this.progress,
            this.phase,
            this.cycleProgress
        );


        this.animationId =
            requestAnimationFrame(
                this.update.bind(this)
            );

    }


    // ==========================================
    // Phase Detector
    // ==========================================

    getPhase(
        cycle =
            this.cycleProgress
    ) {

        // ======================================
        // Deep Night
        // ======================================

        if (
            cycle < 0.22
        ) {

            return "NIGHT";

        }


        // ======================================
        // Late Night
        // ======================================

        if (
            cycle < 0.34
        ) {

            return "LATE_NIGHT";

        }


        // ======================================
        // Before Sunrise
        // ======================================

        if (
            cycle < 0.44
        ) {

            return "BLUE_HOUR";

        }


        // ======================================
        // Sunrise
        // ======================================

        if (
            cycle < 0.56
        ) {

            return "SUNRISE";

        }


        // ======================================
        // Morning
        // ======================================

        if (
            cycle < 0.69
        ) {

            return "MORNING";

        }


        // ======================================
        // Day
        // ======================================

        if (
            cycle < 0.78
        ) {

            return "DAY";

        }


        // ======================================
        // Sunset
        // ======================================

        if (
            cycle < 0.88
        ) {

            return "SUNSET";

        }


        // ======================================
        // Dusk
        // ======================================

        if (
            cycle < 0.95
        ) {

            return "DUSK";

        }


        // ======================================
        // Return To Night
        // ======================================

        return "NIGHT";

    }


    // ==========================================
    // Lighting Curve
    // ==========================================

    getLightProgress(
        cycle =
            this.cycleProgress
    ) {

        /*
         * Những giá trị bên phải được
         * giữ gần giống TimeEngine cũ.
         *
         * Nhờ vậy:
         *
         * Moon
         * Stars
         * Firefly
         * Clouds
         * Grass
         * Flowers
         * Ground
         * DayLight
         *
         * không cần viết lại toàn bộ.
         */

        const points = [

            // NIGHT
            [
                0.00,
                0.00
            ],

            // LATE NIGHT
            [
                0.22,
                0.28
            ],

            // BLUE HOUR
            [
                0.34,
                0.45
            ],

            // SUNRISE
            [
                0.44,
                0.62
            ],

            // MORNING
            [
                0.56,
                0.78
            ],

            // NEAR DAY
            [
                0.69,
                0.92
            ],

            // DAY
            [
                0.78,
                1.00
            ],

            // SUNSET
            [
                0.88,
                0.78
            ],

            // DUSK
            [
                0.95,
                0.45
            ],

            // NIGHT
            [
                1.00,
                0.00
            ]

        ];


        // ======================================
        // Find Current Segment
        // ======================================

        for (
            let i = 0;
            i <
            points.length - 1;
            i++
        ) {

            const [
                x1,
                y1
            ] =
                points[i];


            const [
                x2,
                y2
            ] =
                points[i + 1];


            if (
                cycle <= x2
            ) {

                let t =
                    (
                        cycle -
                        x1
                    ) /
                    (
                        x2 -
                        x1
                    );


                t =
                    Math.max(
                        0,
                        Math.min(
                            1,
                            t
                        )
                    );


                /*
                 * Smoothstep
                 *
                 * Không đổi ánh sáng
                 * quá gắt ở mốc phase.
                 */

                t =
                    t *
                    t *
                    (
                        3 -
                        2 * t
                    );


                return (
                    y1 +
                    (
                        y2 -
                        y1
                    ) *
                    t
                );

            }

        }


        return 0;

    }


    // ==========================================
    // Phase Update
    // ==========================================

    updatePhase() {

        const nextPhase =
            this.getPhase();


        if (
            nextPhase ===
            this.previousPhase
        ) {

            return;

        }


        this.previousPhase =
            nextPhase;


        this.phase =
            nextPhase;


        console.log(
            `[Aurora Time] ${this.phase}`
        );


        this.onPhaseChange?.(
            this.phase,
            this.cycleProgress,
            this.progress
        );

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running = false;


        if (
            this.animationId
        ) {

            cancelAnimationFrame(
                this.animationId
            );


            this.animationId =
                null;

        }

    }

}