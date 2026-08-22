/**
 * ==========================================
 * Aurora Engine
 * Shooting Star Manager
 * ------------------------------------------
 * Realistic / anime shooting stars
 * Build 002
 * ==========================================
 */

class ShootingStarManager {

    constructor(container) {

        this.container = container;

        this.layer = null;

        this.running = false;

        this.currentPhase = "NIGHT";
        this.currentProgress = 0;
        this.currentCycleProgress = 0;

        this.spawnTimer = null;

        this.activeStars = new Set();

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;
        if (!this.container) return;

        this.running = true;

        this.layer =
            document.createElement("div");

        this.layer.id =
            "shooting-star-layer";

        this.layer.setAttribute(
            "aria-hidden",
            "true"
        );

        this.container.appendChild(
            this.layer
        );

        this.scheduleNext();

    }

    // ==========================================
// Phase
// ==========================================

setPhase(phase) {

    if (!phase) return;

    this.currentPhase =
        phase;


    /*
     * Nếu chuyển sang ban ngày,
     * hủy timer spawn hiện tại.
     *
     * Sau đó tạo lịch mới phù hợp
     * với phase mới.
     */

    clearTimeout(
        this.spawnTimer
    );

    this.spawnTimer = null;


    if (!this.running) return;


    // ======================================
    // Night Phases
    // ======================================

    if (
        phase === "NIGHT" ||
        phase === "LATE_NIGHT" ||
        phase === "BLUE_HOUR"
    ) {

        this.scheduleNext();

    }

}


    // ==========================================
    // Time Update
    // ==========================================

    setTimeProgress(
        progress = 0,
        phase = "NIGHT",
        cycleProgress = 0
    ) {

        this.currentProgress =
            progress;

        this.currentPhase =
            phase;

        this.currentCycleProgress =
            cycleProgress;

    }


    // ==========================================
    // Spawn Logic
    // ==========================================

    canSpawn() {

        return (
            this.currentPhase === "NIGHT" ||
            this.currentPhase === "LATE_NIGHT" ||
            this.currentPhase === "BLUE_HOUR"
        );

    }


    scheduleNext() {

        if (!this.running) return;

        clearTimeout(this.spawnTimer);

        /*
         * Không cho sao băng xuất hiện quá dày.
         * Mỗi lần cách nhau khoảng 7–16 giây.
         */

        let delay =
            this.random(7000, 16000);

        /*
         * BLUE_HOUR hiếm hơn.
         */

        if (this.currentPhase === "BLUE_HOUR") {

            delay =
                this.random(11000, 19000);

        }

        this.spawnTimer =
            setTimeout(() => {

                if (!this.running) return;

                if (this.canSpawn()) {

                    /*
                     * Tỉ lệ xuất hiện vừa phải
                     * để tạo cảm giác bất ngờ.
                     */

                    const chance =
                        this.currentPhase === "BLUE_HOUR"
                            ? 0.45
                            : 0.72;

                    if (Math.random() < chance) {

                        this.spawn();

                    }

                }

                this.scheduleNext();

            }, delay);

    }


    // ==========================================
// Spawn
// ==========================================

spawn() {

    if (!this.running) return;

    if (!this.layer) return;


    // ======================================
    // Root
    // ======================================

    const star =
        document.createElement("div");


    star.className =
        "shooting-star";


    // ======================================
    // Tail
    // ======================================

    const tail =
        document.createElement("span");


    tail.className =
        "shooting-star-tail";


    // ======================================
    // Glow
    // ======================================

    const glow =
        document.createElement("span");


    glow.className =
        "shooting-star-glow";


    // ======================================
    // Core
    // ======================================

    const core =
        document.createElement("span");


    core.className =
        "shooting-star-core";


    star.appendChild(
        tail
    );


    star.appendChild(
        glow
    );


    star.appendChild(
        core
    );


    // ======================================
    // Start Position
    // ======================================
    //
    // Chủ yếu xuất hiện ở nửa trên,
    // phía phải / giữa bầu trời.
    // ======================================

    const startX =
        this.random(
            55,
            96
        );


    const startY =
        this.random(
            6,
            34
        );


    // ======================================
    // Travel
    // ======================================
    //
    // Bay chéo xuống về phía trái.
    // ======================================

    const travelX =
        this.random(
            -430,
            -280
        );


    const travelY =
        this.random(
            150,
            260
        );


    // ======================================
    // Angle
    // ======================================

    const angle =
        this.random(
            143,
            149
        );


    // ======================================
    // Duration
    // ======================================
    //
    // Sao băng nên nhanh.
    // ======================================

    const duration =
        this.random(
            620,
            950
        );


    // ======================================
    // Small Start Delay
    // ======================================

    const delay =
        this.random(
            20,
            90
        );


    // ======================================
    // Scale
    // ======================================

    const scale =
        this.random(
            0.78,
            1.05
        );


    // ======================================
    // Tail
    // ======================================

    const tailLength =
        this.random(
            100,
            165
        );


    const tailThickness =
        this.random(
            0.9,
            1.5
        );


    // ======================================
    // Glow
    // ======================================

    const glowSize =
        this.random(
            10,
            16
        );


    // ======================================
    // Opacity
    // ======================================

    const opacity =
        this.random(
            0.78,
            1
        );


    // ======================================
    // Position
    // ======================================

    star.style.left =
        `${startX}%`;


    star.style.top =
        `${startY}%`;


    // ======================================
    // CSS Variables
    // ======================================

    star.style.setProperty(
        "--shooting-star-travel-x",
        `${travelX}px`
    );


    star.style.setProperty(
        "--shooting-star-travel-y",
        `${travelY}px`
    );


    star.style.setProperty(
        "--shooting-star-angle",
        `${angle}deg`
    );


    star.style.setProperty(
        "--shooting-star-duration",
        `${duration}ms`
    );


    star.style.setProperty(
        "--shooting-star-delay",
        `${delay}ms`
    );


    star.style.setProperty(
        "--shooting-star-scale",
        scale
    );


    star.style.setProperty(
        "--shooting-star-tail-length",
        `${tailLength}px`
    );


    star.style.setProperty(
        "--shooting-star-tail-thickness",
        `${tailThickness}px`
    );


    star.style.setProperty(
        "--shooting-star-glow-size",
        `${glowSize}px`
    );


    star.style.setProperty(
        "--shooting-star-opacity",
        opacity
    );


    // ======================================
    // Append
    // ======================================

    this.layer.appendChild(
        star
    );


    this.activeStars.add(
        star
    );


    // ======================================
    // Start Animation
    // ======================================
    //
    // Chờ 1 frame để browser
    // nhận trạng thái ban đầu trước.
    // ======================================

    requestAnimationFrame(
        () => {

            if (!this.running) {

                this.activeStars.delete(
                    star
                );

                star.remove();

                return;

            }


            star.classList.add(
                "is-active"
            );

        }
    );


    // ======================================
    // Cleanup
    // ======================================

    const totalLifetime =
        duration +
        delay +
        250;


    setTimeout(
        () => {

            this.activeStars.delete(
                star
            );


            star.remove();

        },
        totalLifetime
    );

}


    // ==========================================
    // Helpers
    // ==========================================

    random(min, max) {

        return min + Math.random() * (max - min);

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running = false;

        clearTimeout(this.spawnTimer);
        this.spawnTimer = null;

        this.activeStars.forEach(star => {
            star.remove();
        });

        this.activeStars.clear();

        this.layer?.remove();
        this.layer = null;

    }

}