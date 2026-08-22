/**
 * ==========================================
 * Aurora 5.0
 * Tree Wind Manager
 * ------------------------------------------
 * Image Tree System
 * Build 006
 *
 * - Uses aurora-tree.webp
 * - Works day + sunset + night
 * - Gentle natural wind sway
 * - Strong trunk stays stable
 * - Slight canopy movement
 * - Phase-aware lighting
 * - Lightweight
 * ==========================================
 */

class TreeWindManager {

    constructor(container) {

        this.container =
            container;


        this.running =
            false;


        this.layer =
            null;


        this.tree =
            null;


        this.canopy =
            null;


        this.phase =
            "NIGHT";


        this.progress =
            0;


        this.cycleProgress =
            0;


        this.time =
            0;


        this.lastTime =
            0;


        this.animationId =
            null;


        this.resizeHandler =
            this.handleResize.bind(
                this
            );

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;

        if (!this.container) return;


        this.running =
            true;


        this.removeExisting();


        this.createTree();


        this.applyLighting();


        this.startAnimation();


        window.addEventListener(
            "resize",
            this.resizeHandler
        );

    }


    // ==========================================
    // Start Compatibility
    // ==========================================

    start() {

        if (!this.running) {

            this.init();

        }

    }


    // ==========================================
    // Remove Old Tree
    // ==========================================

    removeExisting() {

        const selectors = [

            "#aurora-tree-layer",

            "#tree-layer",

            ".tree-layer",

            ".aurora-tree",

            ".tree",

            ".tree-trunk",

            ".tree-crown"

        ];


        selectors.forEach(
            selector => {

                document
                    .querySelectorAll(
                        selector
                    )
                    .forEach(
                        element =>
                            element.remove()
                    );

            }
        );

    }


    // ==========================================
    // Create Tree
    // ==========================================

    createTree() {

        // ======================================
        // Layer
        // ======================================

        const layer =
            document.createElement(
                "div"
            );


        layer.id =
            "aurora-tree-layer";


        layer.setAttribute(
            "aria-hidden",
            "true"
        );


        // ======================================
        // Main Tree
        // ======================================

        const tree =
            document.createElement(
                "img"
            );


        tree.className =
            "aurora-tree-image";


        tree.src =
            "assets/tree/aurora-tree.webp";


        tree.alt =
            "";


        tree.draggable =
            false;


        // ======================================
        // Canopy Copy
        // ======================================
        //
        // Đây là một bản sao rất nhẹ
        // chỉ dùng phần trên cây.
        //
        // Nó giúp phần ngọn rung khác thân,
        // nhưng biên độ cực nhỏ nên không bị
        // cảm giác ảnh nhân đôi.
        // ======================================

        const canopy =
            document.createElement(
                "img"
            );


        canopy.className =
            "aurora-tree-canopy";


        canopy.src =
            "assets/tree/aurora-tree.webp";


        canopy.alt =
            "";


        canopy.draggable =
            false;


        // ======================================
        // Load Error
        // ======================================

        tree.onerror =
            () => {

                console.warn(
                    "[TreeWindManager] Missing assets/tree/aurora-tree.webp"
                );

            };


        // ======================================
        // Build
        // ======================================

        layer.appendChild(
            tree
        );


        layer.appendChild(
            canopy
        );


        this.container.appendChild(
            layer
        );


        this.layer =
            layer;


        this.tree =
            tree;


        this.canopy =
            canopy;


        this.applyResponsiveLayout();

    }


    // ==========================================
    // Responsive Layout
    // ==========================================

    applyResponsiveLayout() {

        if (!this.layer) return;


        const width =
            this.container
                .clientWidth;


        const height =
            this.container
                .clientHeight;


        if (
            !width ||
            !height
        ) {

            return;

        }


        /*
         * Desktop:
         * cây chiếm khoảng 46–52% chiều cao.
         *
         * Ở màn hình 16:9 giống hiện tại,
         * mình để khoảng 88% chiều cao để
         * cây vươn lên như screenshot cũ.
         */

        let treeHeight;


        if (
            width >=
            1200
        ) {

            treeHeight =
                height *
                0.93;

        }

        else if (
            width >=
            768
        ) {

            treeHeight =
                height *
                0.91;

        }

        else {

            treeHeight =
                height *
                0.86;

        }


        this.layer.style.setProperty(
            "--aurora-tree-height",
            `${treeHeight}px`
        );

    }


    // ==========================================
    // Animation
    // ==========================================

    startAnimation() {

        cancelAnimationFrame(
            this.animationId
        );


        this.lastTime =
            performance.now();


        const frame =
            now => {

                if (!this.running) {

                    return;

                }


                const delta =
                    Math.min(
                        32,
                        now -
                        this.lastTime
                    );


                this.lastTime =
                    now;


                this.time +=
                    delta /
                    1000;


                this.updateWind();


                this.animationId =
                    requestAnimationFrame(
                        frame
                    );

            };


        this.animationId =
            requestAnimationFrame(
                frame
            );

    }


    // ==========================================
    // Natural Wind
    // ==========================================

    updateWind() {

        if (!this.tree) return;


        // ======================================
        // Slow base sway
        // ======================================

        const slow =
            Math.sin(
                this.time *
                0.34
            );


        // ======================================
        // Secondary uneven sway
        // ======================================

        const secondary =
            Math.sin(
                this.time *
                0.61 +
                1.8
            );


        // ======================================
        // Very slow breeze
        // ======================================

        const breeze =
            Math.sin(
                this.time *
                0.13 +
                0.7
            );


        /*
         * Thân cây gần như không chuyển động.
         */

        const trunkRotate =
            slow *
            0.18 +
            secondary *
            0.055 +
            breeze *
            0.05;


        const trunkSkew =
            slow *
            0.06;


        /*
         * Phần tán chịu gió rõ hơn một chút.
         */

        const canopyRotate =
            slow *
            0.29 +
            secondary *
            0.12 +
            breeze *
            0.08;


        const canopyX =
            slow *
            1.4 +
            secondary *
            0.55;


        // ======================================
        // Apply Main Tree
        // ======================================

        this.tree.style.transform =
            `
            rotate(
                ${trunkRotate}deg
            )

            skewX(
                ${trunkSkew}deg
            )
            `;


        // ======================================
        // Apply Canopy
        // ======================================

        if (this.canopy) {

            this.canopy.style.transform =
                `
                translate3d(
                    ${canopyX}px,
                    0,
                    0
                )

                rotate(
                    ${canopyRotate}deg
                )
                `;

        }

    }


    // ==========================================
    // Phase
    // ==========================================

    setPhase(phase) {

        if (!phase) return;


        this.phase =
            phase;


        if (!this.running) return;


        this.applyLighting();

    }


    // ==========================================
    // Time Compatibility
    // ==========================================

    setTimeProgress(
        progress = 0,
        phase = null,
        cycleProgress = 0
    ) {

        this.progress =
            this.clamp(
                progress,
                0,
                1
            );


        this.cycleProgress =
            this.clamp(
                cycleProgress,
                0,
                1
            );


        if (phase) {

            this.phase =
                phase;

        }


        if (!this.running) return;


        this.applyLighting();

    }


    // ==========================================
    // Lighting
    // ==========================================

    applyLighting() {

        if (!this.layer) return;


        const look =
            this.getPhaseLook();


        this.layer.style.setProperty(
            "--tree-brightness",
            look.brightness
        );


        this.layer.style.setProperty(
            "--tree-saturation",
            look.saturation
        );


        this.layer.style.setProperty(
            "--tree-contrast",
            look.contrast
        );


        this.layer.style.setProperty(
            "--tree-hue",
            `${look.hue}deg`
        );


        this.layer.style.setProperty(
            "--tree-opacity",
            look.opacity
        );


        this.layer.style.setProperty(
            "--tree-canopy-opacity",
            look.canopyOpacity
        );


        this.layer.style.setProperty(
            "--tree-shadow",
            look.shadow
        );

    }


    // ==========================================
    // Phase Look
    // ==========================================

    getPhaseLook() {

        switch (
            this.phase
        ) {


            // ==================================
            // Sunrise
            // ==================================

            case "SUNRISE":

                return {

                    brightness:
                        0.88,

                    saturation:
                        0.90,

                    contrast:
                        1.04,

                    hue:
                        -4,

                    opacity:
                        1,

                    canopyOpacity:
                        0.18,

                    shadow:
                        0.08

                };


            // ==================================
            // Morning
            // ==================================

            case "MORNING":

                return {

                    brightness:
                        0.96,

                    saturation:
                        0.96,

                    contrast:
                        1.02,

                    hue:
                        0,

                    opacity:
                        1,

                    canopyOpacity:
                        0.17,

                    shadow:
                        0.05

                };


            // ==================================
            // Day
            // ==================================

            case "DAY":

                return {

                    /*
                     * Không để quá sáng.
                     * Cây vẫn là foreground.
                     */

                    brightness:
                        0.94,

                    saturation:
                        0.96,

                    contrast:
                        1.03,

                    hue:
                        0,

                    opacity:
                        1,

                    canopyOpacity:
                        0.16,

                    shadow:
                        0.04

                };


            // ==================================
            // Sunset
            // ==================================

            case "SUNSET":

                return {

                    brightness:
                        0.78,

                    saturation:
                        0.86,

                    contrast:
                        1.06,

                    hue:
                        -7,

                    opacity:
                        1,

                    canopyOpacity:
                        0.18,

                    shadow:
                        0.12

                };


            // ==================================
            // Dusk
            // ==================================

            case "DUSK":

                return {

                    brightness:
                        0.59,

                    saturation:
                        0.70,

                    contrast:
                        1.08,

                    hue:
                        8,

                    opacity:
                        1,

                    canopyOpacity:
                        0.16,

                    shadow:
                        0.20

                };


            // ==================================
            // Blue Hour
            // ==================================

            case "BLUE_HOUR":

                return {

                    brightness:
                        0.48,

                    saturation:
                        0.62,

                    contrast:
                        1.10,

                    hue:
                        12,

                    opacity:
                        1,

                    canopyOpacity:
                        0.15,

                    shadow:
                        0.27

                };


            // ==================================
            // Late Night
            // ==================================

            case "LATE_NIGHT":

                return {

                    brightness:
                        0.38,

                    saturation:
                        0.54,

                    contrast:
                        1.12,

                    hue:
                        15,

                    opacity:
                        1,

                    canopyOpacity:
                        0.13,

                    shadow:
                        0.34

                };


            // ==================================
            // Night
            // ==================================

            case "NIGHT":

            default:

                return {

                    /*
                     * Ban đêm vẫn giữ được
                     * texture thân + lá,
                     * nhưng gần silhouette.
                     */

                    brightness:
                        0.40,

                    saturation:
                        0.56,

                    contrast:
                        1.12,

                    hue:
                        15,

                    opacity:
                        1,

                    canopyOpacity:
                        0.14,

                    shadow:
                        0.32

                };

        }

    }


    // ==========================================
    // Resize
    // ==========================================

    handleResize() {

        if (!this.running) return;


        this.applyResponsiveLayout();

    }


    // ==========================================
    // Compatibility
    // ==========================================

    /*
     * Nếu WindManager cũ gọi method này
     * thì không báo lỗi.
     */

    setWind(value = 0) {

        /*
         * Hệ thống hiện tại tự tạo
         * chuyển động gió nội bộ.
         *
         * Có thể kết nối WindManager
         * ở bước sau nếu cần.
         */

    }


    // ==========================================
    // Helpers
    // ==========================================

    clamp(
        value,
        min,
        max
    ) {

        return Math.max(
            min,
            Math.min(
                max,
                value
            )
        );

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running =
            false;


        cancelAnimationFrame(
            this.animationId
        );


        this.animationId =
            null;


        window.removeEventListener(
            "resize",
            this.resizeHandler
        );


        this.layer?.remove();


        this.layer =
            null;


        this.tree =
            null;


        this.canopy =
            null;

    }

}