/**
 * ==========================================
 * Aurora 5.0
 * Night Atmosphere Manager
 * ------------------------------------------
 * Micro stars + horizon night haze.
 * Build 001
 * ==========================================
 */

class NightAtmosphereManager {

    constructor(container) {

        this.container = container;

        this.layer = null;
        this.microStarLayer = null;
        this.haze = null;

        this.microStars = [];

        this.running = false;

        /*
         * Không cần quá nhiều.
         * 72 chỉ đóng vai trò lớp sao rất xa.
         */
        this.count = 72;

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;

        if (!this.container) return;

        this.running = true;

        this.createLayer();

        this.createMicroStars();

    }


    // ==========================================
    // Layer
    // ==========================================

    createLayer() {

        this.layer =
            document.createElement("div");

        this.layer.id =
            "night-atmosphere-layer";

        this.layer.setAttribute(
            "aria-hidden",
            "true"
        );


        // Micro Stars
        this.microStarLayer =
            document.createElement("div");

        this.microStarLayer.id =
            "micro-star-layer";


        // Horizon Haze
        this.haze =
            document.createElement("div");

        this.haze.id =
            "night-horizon-haze";


        this.layer.appendChild(
            this.microStarLayer
        );

        this.layer.appendChild(
            this.haze
        );


        this.container.appendChild(
            this.layer
        );

    }


    // ==========================================
    // Micro Stars
    // ==========================================

    createMicroStars() {

        if (!this.microStarLayer) return;


        for (
            let i = 0;
            i < this.count;
            i++
        ) {

            const star =
                document.createElement(
                    "span"
                );


            star.className =
                "aurora-micro-star";


            /*
             * Nhỏ hơn sao chính rất nhiều.
             */

            const size =
                0.45 +
                Math.random() * 0.65;


            star.style.left =
                `${Math.random() * 100}%`;


            /*
             * Chỉ phân bố ở phần trời.
             * Không rải xuống vùng ground.
             */

            star.style.top =
                `${
                    2 +
                    Math.random() * 64
                }%`;


            star.style.width =
                `${size}px`;

            star.style.height =
                `${size}px`;


            // Độ sáng riêng
            star.style.setProperty(
                "--micro-star-opacity",
                0.16 +
                Math.random() * 0.36
            );


            // Twinkle rất chậm
            star.style.setProperty(
                "--micro-star-duration",
                `${
                    6 +
                    Math.random() * 8
                }s`
            );


            // Không nhấp nháy đồng bộ
            star.style.setProperty(
                "--micro-star-delay",
                `${
                    -Math.random() * 10
                }s`
            );


            this.microStarLayer.appendChild(
                star
            );


            this.microStars.push(
                star
            );

        }

    }


    // ==========================================
    // Time
    // ==========================================

    setTimeProgress(
        cycleProgress = 0
    ) {

        if (!this.layer) return;


        const cycle =
            Math.max(
                0,
                Math.min(
                    1,
                    cycleProgress
                )
            );


        let night = 0;


        // ======================================
        // NIGHT
        // ======================================

        if (cycle < 0.34) {

            night = 1;

        }


        // ======================================
        // DAWN
        // Slowly disappear
        // ======================================

        else if (cycle < 0.52) {

            let t =
                (
                    cycle -
                    0.34
                ) /
                (
                    0.52 -
                    0.34
                );


            t =
                Math.max(
                    0,
                    Math.min(
                        1,
                        t
                    )
                );


            t =
                t *
                t *
                (
                    3 -
                    2 * t
                );


            night =
                1 - t;

        }


        // ======================================
        // DAY
        // ======================================

        else if (
            cycle < 0.885
        ) {

            night = 0;

        }


        // ======================================
        // DUSK
        // Return slowly
        // ======================================

        else if (
            cycle < 0.98
        ) {

            let t =
                (
                    cycle -
                    0.885
                ) /
                (
                    0.98 -
                    0.885
                );


            t =
                Math.max(
                    0,
                    Math.min(
                        1,
                        t
                    )
                );


            night =
                t *
                t *
                (
                    3 -
                    2 * t
                );

        }


        // ======================================
        // NIGHT AGAIN
        // ======================================

        else {

            night = 1;

        }


        // ======================================
        // Apply
        // ======================================

        this.layer.style.setProperty(
            "--aurora-night-atmosphere-opacity",
            night
        );


        /*
         * Haze phải cực nhẹ.
         * Không biến thành sương.
         */

        this.layer.style.setProperty(
            "--aurora-night-haze-opacity",
            night * 0.34
        );

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running = false;


        this.layer?.remove();


        this.layer = null;

        this.microStarLayer = null;

        this.haze = null;


        this.microStars.length = 0;

    }

}