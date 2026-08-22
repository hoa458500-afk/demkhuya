/**
 * ==========================================
 * Aurora 5.0
 * Ground Manager
 * Build 003
 * ------------------------------------------
 * 3-Layer Image Ground System
 *
 * - hill-back.webp
 * - hill-mid.webp
 * - ground-front.webp
 *
 * - Removes all old ground layers
 * - No gray legacy strip
 * - Image keeps natural aspect ratio
 * - Fallback if image is missing
 * - Day / night lighting
 * - Gentle parallax
 * ==========================================
 */

class GroundManager {

    constructor(container) {

        this.container =
            container;


        this.running =
            false;


        this.phase =
            "NIGHT";


        this.progress =
            0;


        this.cycleProgress =
            0;


        this.layer =
            null;


        this.back =
            null;


        this.mid =
            null;


        this.front =
            null;


        this.backImage =
            null;


        this.midImage =
            null;


        this.frontImage =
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


        // ======================================
        // Remove legacy terrain
        // ======================================

        this.removeExisting();


        // ======================================
        // New image terrain
        // ======================================

        this.createLayer();


        // ======================================
        // Initial lighting
        // ======================================

        this.applyPhaseStyle(
            this.phase
        );


        // ======================================
        // Resize
        // ======================================

        window.addEventListener(
            "resize",
            this.resizeHandler
        );

    }


    // ==========================================
    // Start compatibility
    // ==========================================

    start() {

        if (!this.running) {

            this.init();

        }

    }


    // ==========================================
    // Remove All Old Ground Systems
    // ==========================================

    removeExisting() {

        /*
         * New layer
         */

        document
            .querySelectorAll(
                "#ground-layer"
            )
            .forEach(
                element =>
                    element.remove()
            );


        /*
         * Old Aurora GroundManager layers.
         */

        const legacySelectors = [

            "#hill-back-layer",

            "#hill-front-layer",

            "#aurora-ground",

            ".hill-back-layer",

            ".hill-front-layer",

            ".aurora-ground",

            ".legacy-ground",

            ".legacy-hills"

        ];


        legacySelectors.forEach(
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
    // Create Main Layer
    // ==========================================

    createLayer() {

        if (!this.container) return;


        const layer =
            document.createElement(
                "div"
            );


        layer.id =
            "ground-layer";


        layer.setAttribute(
            "aria-hidden",
            "true"
        );


        Object.assign(
            layer.style,
            {

                position:
                    "absolute",

                inset:
                    "0",

                overflow:
                    "hidden",

                pointerEvents:
                    "none",

                userSelect:
                    "none",

                zIndex:
                    "22"

            }
        );


        this.container.appendChild(
            layer
        );


        this.layer =
            layer;


        // ======================================
        // Create 3 terrain layers
        // ======================================

        this.createBackHill();

        this.createMidHill();

        this.createFrontGround();


        // ======================================
        // Layout
        // ======================================

        this.applyLayout();

    }


    // ==========================================
    // Back Hill
    // ==========================================

    createBackHill() {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "ground-piece ground-back";


        const img =
            document.createElement(
                "img"
            );


        img.className =
            "ground-image ground-back-image";


        img.alt =
            "";


        img.draggable =
            false;


        // ======================================
        // Load success
        // ======================================

        img.onload =
            () => {

                /*
                 * Important:
                 * clear fallback completely.
                 */

                piece.style.background =
                    "transparent";


                piece.style.clipPath =
                    "none";


                piece.classList.add(
                    "image-loaded"
                );

            };


        // ======================================
        // Load error
        // ======================================

        img.onerror =
            () => {

                img.style.display =
                    "none";


                this.applyBackFallback(
                    piece
                );

            };


        /*
         * Set src AFTER events.
         */

        img.src =
            "assets/ground/hill-back.webp";


        piece.appendChild(
            img
        );


        this.layer.appendChild(
            piece
        );


        this.back =
            piece;


        this.backImage =
            img;

    }


    // ==========================================
    // Mid Hill
    // ==========================================

    createMidHill() {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "ground-piece ground-mid";


        const img =
            document.createElement(
                "img"
            );


        img.className =
            "ground-image ground-mid-image";


        img.alt =
            "";


        img.draggable =
            false;


        img.onload =
            () => {

                piece.style.background =
                    "transparent";


                piece.style.clipPath =
                    "none";


                piece.classList.add(
                    "image-loaded"
                );

            };


        img.onerror =
            () => {

                img.style.display =
                    "none";


                this.applyMidFallback(
                    piece
                );

            };


        img.src =
            "assets/ground/hill-mid.webp";


        piece.appendChild(
            img
        );


        this.layer.appendChild(
            piece
        );


        this.mid =
            piece;


        this.midImage =
            img;

    }


    // ==========================================
    // Foreground
    // ==========================================

    createFrontGround() {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "ground-piece ground-front";


        const img =
            document.createElement(
                "img"
            );


        img.className =
            "ground-image ground-front-image";


        img.alt =
            "";


        img.draggable =
            false;


        img.onload =
            () => {

                piece.style.background =
                    "transparent";


                piece.style.clipPath =
                    "none";


                piece.classList.add(
                    "image-loaded"
                );

            };


        img.onerror =
            () => {

                img.style.display =
                    "none";


                this.applyFrontFallback(
                    piece
                );

            };


        img.src =
            "assets/ground/ground-front.webp";


        piece.appendChild(
            img
        );


        this.layer.appendChild(
            piece
        );


        this.front =
            piece;


        this.frontImage =
            img;

    }


    // ==========================================
    // Layout
    // ==========================================

    applyLayout() {

        // ======================================
        // Back
        // ======================================

        this.setupPieceStyle(
            this.back,
            {

                width:
                    "108%",

                bottom:
                    "8.2%",

                opacity:
                    "0.72",

                zIndex:
                    "1"

            }
        );


        // ======================================
        // Mid
        // ======================================

        this.setupPieceStyle(
            this.mid,
            {

                width:
                    "112%",

                bottom:
                    "3.0%",

                opacity:
                    "0.94",

                zIndex:
                    "2"

            }
        );


        // ======================================
        // Front
        // ======================================

        this.setupPieceStyle(
            this.front,
            {

                width:
                    "110%",

                bottom:
                    "-4.5%",

                opacity:
                    "1",

                zIndex:
                    "3"

            }
        );

    }


    // ==========================================
    // Piece Base Style
    // ==========================================

    setupPieceStyle(
        piece,
        config
    ) {

        if (!piece) return;


        Object.assign(
            piece.style,
            {

                position:
                    "absolute",

                left:
                    "50%",

                bottom:
                    config.bottom,

                width:
                    config.width,

                height:
                    "auto",

                transform:
                    "translate3d(-50%, 0, 0)",

                transformOrigin:
                    "50% 100%",

                opacity:
                    config.opacity,

                overflow:
                    "visible",

                pointerEvents:
                    "none",

                userSelect:
                    "none",

                zIndex:
                    config.zIndex,

                willChange:
                    "transform, filter, opacity"

            }
        );


        const img =
            piece.querySelector(
                ".ground-image"
            );


        if (!img) return;


        Object.assign(
            img.style,
            {

                display:
                    "block",

                width:
                    "100%",

                height:
                    "auto",

                objectFit:
                    "contain",

                objectPosition:
                    "center bottom",

                pointerEvents:
                    "none",

                userSelect:
                    "none",

                maxWidth:
                    "none"

            }
        );

    }


    // ==========================================
    // Fallback - Back
    // ==========================================

    applyBackFallback(piece) {

        if (!piece) return;


        /*
         * Fallback doesn't use a rectangle.
         * Clip creates actual hill silhouette.
         */

        piece.style.height =
            "16%";


        piece.style.bottom =
            "9%";


        piece.style.background =
            `
            linear-gradient(
                to bottom,
                rgba(85, 108, 116, 0.74),
                rgba(52, 73, 78, 0.92)
            )
            `;


        piece.style.clipPath =
            `
            polygon(
                0% 73%,
                8% 64%,
                16% 61%,
                25% 68%,
                34% 59%,
                43% 66%,
                52% 57%,
                62% 63%,
                72% 54%,
                81% 62%,
                90% 58%,
                100% 70%,
                100% 100%,
                0% 100%
            )
            `;

    }


    // ==========================================
    // Fallback - Mid
    // ==========================================

    applyMidFallback(piece) {

        if (!piece) return;


        piece.style.height =
            "19%";


        piece.style.bottom =
            "3.5%";


        piece.style.background =
            `
            linear-gradient(
                to bottom,
                rgba(56, 79, 61, 0.92),
                rgba(36, 52, 39, 1)
            )
            `;


        piece.style.clipPath =
            `
            polygon(
                0% 72%,
                8% 66%,
                17% 69%,
                26% 56%,
                35% 63%,
                45% 48%,
                56% 55%,
                66% 44%,
                77% 52%,
                87% 54%,
                94% 61%,
                100% 72%,
                100% 100%,
                0% 100%
            )
            `;

    }


    // ==========================================
    // Fallback - Front
    // ==========================================

    applyFrontFallback(piece) {

        if (!piece) return;


        piece.style.height =
            "15%";


        piece.style.bottom =
            "0";


        piece.style.background =
            `
            linear-gradient(
                to bottom,
                rgba(25, 40, 24, 1),
                rgba(12, 21, 13, 1)
            )
            `;


        piece.style.clipPath =
            `
            polygon(
                0% 38%,
                9% 34%,
                19% 38%,
                30% 31%,
                42% 37%,
                54% 30%,
                66% 34%,
                78% 31%,
                89% 35%,
                100% 39%,
                100% 100%,
                0% 100%
            )
            `;

    }


    // ==========================================
    // Resize
    // ==========================================

    handleResize() {

        if (!this.running) return;


        this.applyLayout();


        this.updateParallax(
            this.cycleProgress
        );

    }


    // ==========================================
    // Phase
    // ==========================================

    setPhase(phase) {

        if (!phase) return;


        this.phase =
            phase;


        if (!this.running) return;


        this.applyPhaseStyle(
            phase
        );

    }


    // ==========================================
    // Time Progress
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


        this.applyPhaseStyle(
            this.phase
        );


        this.updateParallax(
            this.cycleProgress
        );

    }


    // ==========================================
    // Lighting
    // ==========================================

    applyPhaseStyle(phase) {

        const look =
            this.getLookByPhase(
                phase
            );


        this.applyLookToPiece(
            this.back,
            look.back
        );


        this.applyLookToPiece(
            this.mid,
            look.mid
        );


        this.applyLookToPiece(
            this.front,
            look.front
        );

    }


    // ==========================================
    // Phase Color Profiles
    // ==========================================

    getLookByPhase(phase) {

        switch (phase) {


            // ==================================
            // Sunrise
            // ==================================

            case "SUNRISE":

                return {

                    back: {

                        brightness:
                            0.98,

                        saturation:
                            0.92,

                        contrast:
                            1,

                        hue:
                            -4

                    },


                    mid: {

                        brightness:
                            0.91,

                        saturation:
                            0.94,

                        contrast:
                            1.02,

                        hue:
                            -2

                    },


                    front: {

                        brightness:
                            0.82,

                        saturation:
                            0.92,

                        contrast:
                            1.04,

                        hue:
                            0

                    }

                };


            // ==================================
            // Morning
            // ==================================

            case "MORNING":

                return {

                    back: {

                        brightness:
                            1.02,

                        saturation:
                            0.98,

                        contrast:
                            1,

                        hue:
                            0

                    },


                    mid: {

                        brightness:
                            0.98,

                        saturation:
                            1,

                        contrast:
                            1.02,

                        hue:
                            0

                    },


                    front: {

                        brightness:
                            0.90,

                        saturation:
                            1,

                        contrast:
                            1.04,

                        hue:
                            0

                    }

                };


            // ==================================
            // Day
            // ==================================

            case "DAY":

                return {

                    back: {

                        brightness:
                            1.04,

                        saturation:
                            1,

                        contrast:
                            1,

                        hue:
                            0

                    },


                    mid: {

                        brightness:
                            1,

                        saturation:
                            1,

                        contrast:
                            1.02,

                        hue:
                            0

                    },


                    front: {

                        brightness:
                            0.92,

                        saturation:
                            1,

                        contrast:
                            1.05,

                        hue:
                            0

                    }

                };


            // ==================================
            // Sunset
            // ==================================

            case "SUNSET":

                return {

                    back: {

                        brightness:
                            0.86,

                        saturation:
                            0.91,

                        contrast:
                            1.03,

                        hue:
                            -7

                    },


                    mid: {

                        brightness:
                            0.80,

                        saturation:
                            0.89,

                        contrast:
                            1.05,

                        hue:
                            -5

                    },


                    front: {

                        brightness:
                            0.70,

                        saturation:
                            0.84,

                        contrast:
                            1.07,

                        hue:
                            -3

                    }

                };


            // ==================================
            // Dusk
            // ==================================

            case "DUSK":

                return {

                    back: {

                        brightness:
                            0.68,

                        saturation:
                            0.78,

                        contrast:
                            1.03,

                        hue:
                            7

                    },


                    mid: {

                        brightness:
                            0.58,

                        saturation:
                            0.70,

                        contrast:
                            1.05,

                        hue:
                            9

                    },


                    front: {

                        brightness:
                            0.45,

                        saturation:
                            0.62,

                        contrast:
                            1.08,

                        hue:
                            11

                    }

                };


            // ==================================
            // Blue Hour
            // ==================================

            case "BLUE_HOUR":

                return {

                    back: {

                        brightness:
                            0.59,

                        saturation:
                            0.68,

                        contrast:
                            1.02,

                        hue:
                            12

                    },


                    mid: {

                        brightness:
                            0.48,

                        saturation:
                            0.59,

                        contrast:
                            1.04,

                        hue:
                            14

                    },


                    front: {

                        brightness:
                            0.35,

                        saturation:
                            0.50,

                        contrast:
                            1.07,

                        hue:
                            15

                    }

                };


            // ==================================
            // Late Night
            // ==================================

            case "LATE_NIGHT":

                return {

                    back: {

                        brightness:
                            0.50,

                        saturation:
                            0.57,

                        contrast:
                            1.01,

                        hue:
                            14

                    },


                    mid: {

                        brightness:
                            0.40,

                        saturation:
                            0.50,

                        contrast:
                            1.04,

                        hue:
                            16

                    },


                    front: {

                        brightness:
                            0.29,

                        saturation:
                            0.42,

                        contrast:
                            1.07,

                        hue:
                            18

                    }

                };


            // ==================================
            // Night
            // ==================================

            case "NIGHT":

            default:

                return {

                    back: {

                        brightness:
                            0.51,

                        saturation:
                            0.58,

                        contrast:
                            1.01,

                        hue:
                            14

                    },


                    mid: {

                        brightness:
                            0.41,

                        saturation:
                            0.51,

                        contrast:
                            1.04,

                        hue:
                            16

                    },


                    front: {

                        brightness:
                            0.30,

                        saturation:
                            0.43,

                        contrast:
                            1.08,

                        hue:
                            18

                    }

                };

        }

    }


    // ==========================================
    // Apply Lighting
    // ==========================================

    applyLookToPiece(
        piece,
        look
    ) {

        if (!piece) return;
        if (!look) return;


        piece.style.filter =
            `
            brightness(
                ${look.brightness}
            )

            saturate(
                ${look.saturation}
            )

            contrast(
                ${look.contrast}
            )

            hue-rotate(
                ${look.hue}deg
            )
            `;

    }


    // ==========================================
    // Gentle Parallax
    // ==========================================

    updateParallax(
        cycleProgress = 0
    ) {

        const t =
            this.clamp(
                cycleProgress,
                0,
                1
            );


        /*
         * Very subtle.
         */

        const wave =
            Math.sin(
                t *
                Math.PI *
                2
            );


        // ======================================
        // Back
        // ======================================

        if (this.back) {

            this.back.style.transform =
                `
                translate3d(
                    calc(
                        -50% +
                        ${wave * 3}px
                    ),
                    0,
                    0
                )
                `;

        }


        // ======================================
        // Mid
        // ======================================

        if (this.mid) {

            this.mid.style.transform =
                `
                translate3d(
                    calc(
                        -50% +
                        ${wave * 5}px
                    ),
                    0,
                    0
                )
                `;

        }


        // ======================================
        // Front
        // ======================================

        if (this.front) {

            this.front.style.transform =
                `
                translate3d(
                    calc(
                        -50% +
                        ${wave * 1.5}px
                    ),
                    0,
                    0
                )
                `;

        }

    }


    // ==========================================
    // Clamp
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


        window.removeEventListener(
            "resize",
            this.resizeHandler
        );


        this.layer?.remove();


        this.layer =
            null;


        this.back =
            null;


        this.mid =
            null;


        this.front =
            null;


        this.backImage =
            null;


        this.midImage =
            null;


        this.frontImage =
            null;

    }

}