/**
 * ==========================================
 * Aurora 5.0
 * Flower Manager
 * ------------------------------------------
 * Cinematic Sunflower Garden
 * Build 014
 *
 * - Foreground garden only
 * - 3 natural depth rows
 * - Irregular clusters
 * - Different flower heights
 * - Some flowers turn left/right
 * - Some flowers bow slightly
 * - Individual sway
 * - Wind wave travels LEFT -> RIGHT
 * - Better night visibility
 * - Moonlight rim
 * - Single canvas for performance
 * ==========================================
 */

class FlowerManager {

    constructor(container) {

        this.container = container;

        this.running = false;

        this.layer = null;
        this.canvas = null;
        this.ctx = null;

        this.flowers = [];

        this.animationId = null;

        this.lastTime = 0;
        this.time = 0;

        this.phase = "NIGHT";

        this.progress = 0;
        this.cycleProgress = 0;

        this.width = 0;
        this.height = 0;

        this.resizeHandler =
            this.handleResize.bind(this);

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;
        if (!this.container) return;

        this.running = true;

        this.removeExisting();

        this.createLayer();

        this.resize();

        this.generateGarden();

        this.startAnimation();

        window.addEventListener(
            "resize",
            this.resizeHandler
        );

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
    // Remove Existing
    // ==========================================

    removeExisting() {

        document
            .getElementById(
                "flower-layer"
            )
            ?.remove();

    }


    // ==========================================
    // Create Layer
    // ==========================================

    createLayer() {

        const layer =
            document.createElement(
                "div"
            );


        layer.id =
            "flower-layer";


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
                    "43"

            }
        );


        const canvas =
            document.createElement(
                "canvas"
            );


        canvas.className =
            "flower-field-canvas";


        Object.assign(
            canvas.style,
            {

                position:
                    "absolute",

                inset:
                    "0",

                width:
                    "100%",

                height:
                    "100%",

                display:
                    "block",

                pointerEvents:
                    "none"

            }
        );


        layer.appendChild(
            canvas
        );


        this.container.appendChild(
            layer
        );


        this.layer =
            layer;


        this.canvas =
            canvas;


        this.ctx =
            canvas.getContext(
                "2d"
            );

    }


    // ==========================================
    // Resize
    // ==========================================

    handleResize() {

        if (!this.running) return;


        this.resize();

        this.generateGarden();

    }


    resize() {

        if (!this.canvas) return;


        this.width =
            this.container.clientWidth;


        this.height =
            this.container.clientHeight;


        /*
         * DPR 1:
         * Aurora có nhiều hiệu ứng chuyển động.
         * Giữ nhẹ GPU.
         */

        this.canvas.width =
            Math.max(
                1,
                Math.floor(
                    this.width
                )
            );


        this.canvas.height =
            Math.max(
                1,
                Math.floor(
                    this.height
                )
            );

    }


    // ==========================================
    // Generate Garden
    // ==========================================

    generateGarden() {

        this.flowers = [];


        if (
            !this.width ||
            !this.height
        ) {

            return;

        }


        /*
         * Vườn chỉ nằm trên dải đất
         * tiền cảnh phía dưới.
         */

        const rows = [

            // ==================================
            // FAR ROW
            // ==================================

            {

                yMin:
                    0.895,

                yMax:
                    0.925,

                spacing:
                    70,

                scaleMin:
                    0.44,

                scaleMax:
                    0.62,

                stemMin:
                    34,

                stemMax:
                    50,

                opacityMin:
                    0.60,

                opacityMax:
                    0.76

            },


            // ==================================
            // MID ROW
            // ==================================

            {

                yMin:
                    0.925,

                yMax:
                    0.963,

                spacing:
                    57,

                scaleMin:
                    0.60,

                scaleMax:
                    0.84,

                stemMin:
                    40,

                stemMax:
                    62,

                opacityMin:
                    0.73,

                opacityMax:
                    0.91

            },


            // ==================================
            // FRONT ROW
            // ==================================

            {

                yMin:
                    0.958,

                yMax:
                    1.018,

                spacing:
                    66,

                scaleMin:
                    0.80,

                scaleMax:
                    1.18,

                stemMin:
                    48,

                stemMax:
                    78,

                opacityMin:
                    0.87,

                opacityMax:
                    1

            }

        ];


        rows.forEach(
            (
                row,
                rowIndex
            ) => {

                const amount =
                    Math.max(
                        12,
                        Math.round(
                            this.width /
                            row.spacing
                        )
                    );


                const slotWidth =
                    this.width /
                    amount;


                for (
                    let i = 0;
                    i < amount;
                    i++
                ) {

                    // ==================================
                    // Natural gaps
                    // ==================================

                    /*
                     * Không trồng kín từng slot.
                     */

                    if (
                        Math.random() <
                        0.11
                    ) {

                        continue;

                    }


                    // ==================================
                    // X
                    // ==================================

                    let x =
                        (
                            i +
                            0.5
                        ) *
                        slotWidth;


                    x +=
                        this.random(
                            -slotWidth *
                            0.54,

                            slotWidth *
                            0.54
                        );


                    x =
                        this.clamp(
                            x,
                            -20,
                            this.width + 20
                        );


                    // ==================================
                    // Cluster feel
                    // ==================================

                    /*
                     * Một số vùng sẽ có hoa dày hơn.
                     */

                    const clusterWave =
                        (
                            Math.sin(
                                (
                                    x /
                                    this.width
                                ) *
                                Math.PI *
                                5.4
                            ) +
                            1
                        ) *
                        0.5;


                    if (
                        clusterWave <
                        0.19 &&
                        Math.random() <
                        0.46
                    ) {

                        continue;

                    }


                    // ==================================
                    // Y
                    // ==================================

                    const yRatio =
                        this.random(
                            row.yMin,
                            row.yMax
                        );


                    const y =
                        this.height *
                        yRatio;


                    // ==================================
                    // Scale
                    // ==================================

                    let scale =
                        this.random(
                            row.scaleMin,
                            row.scaleMax
                        );


                    /*
                     * Một số bông tiền cảnh
                     * hơi nổi hơn.
                     */

                    if (
                        rowIndex === 2 &&
                        Math.random() <
                        0.16
                    ) {

                        scale *=
                            this.random(
                                1.08,
                                1.20
                            );

                    }


                    // ==================================
                    // Stem
                    // ==================================

                    let stemHeight =
                        this.random(
                            row.stemMin,
                            row.stemMax
                        );


                    /*
                     * Một số cây thấp.
                     */

                    if (
                        Math.random() <
                        0.18
                    ) {

                        stemHeight *=
                            this.random(
                                0.70,
                                0.86
                            );

                    }


                    /*
                     * Một số cây cao hơn.
                     */

                    if (
                        Math.random() <
                        0.10
                    ) {

                        stemHeight *=
                            this.random(
                                1.08,
                                1.17
                            );

                    }


                    // ==================================
                    // Facing
                    // ==================================

                    const faceRoll =
                        Math.random();


                    let faceDirection =
                        0;


                    if (
                        faceRoll <
                        0.26
                    ) {

                        faceDirection =
                            -1;

                    }

                    else if (
                        faceRoll >
                        0.74
                    ) {

                        faceDirection =
                            1;

                    }


                    // ==================================
                    // Droop
                    // ==================================

                    let droop =
                        this.random(
                            -0.025,
                            0.065
                        );


                    if (
                        Math.random() <
                        0.15
                    ) {

                        droop =
                            this.random(
                                0.10,
                                0.24
                            );

                    }


                    // ==================================
                    // Bloom size
                    // ==================================

                    const headScale =
                        this.random(
                            0.82,
                            1.14
                        );


                    // ==================================
                    // Bloom maturity
                    // ==================================

                    let bloom =
                        this.random(
                            0.90,
                            1
                        );


                    /*
                     * Thi thoảng có bông
                     * chưa nở hoàn toàn.
                     */

                    if (
                        Math.random() <
                        0.10
                    ) {

                        bloom =
                            this.random(
                                0.68,
                                0.82
                            );

                    }


                    // ==================================
                    // Petals
                    // ==================================

                    const petalCount =
                        15 +
                        Math.floor(
                            Math.random() *
                            6
                        );


                    // ==================================
                    // Individual Wind
                    // ==================================

                    const swayAmplitude =
                        this.random(
                            1.3,
                            4.7
                        );


                    const swaySpeed =
                        this.random(
                            0.34,
                            0.80
                        );


                    const seed =
                        Math.random() *
                        10000;


                    this.flowers.push(
                        {

                            x,

                            y,

                            xRatio:
                                x /
                                this.width,

                            rowIndex,

                            scale,

                            opacity:
                                this.random(
                                    row.opacityMin,
                                    row.opacityMax
                                ),

                            stemHeight,

                            stemCurve:
                                this.random(
                                    -3.4,
                                    3.4
                                ),

                            baseLean:
                                this.random(
                                    -0.065,
                                    0.065
                                ),

                            faceDirection,

                            droop,

                            headScale,

                            bloom,

                            petalCount,

                            petalProfile:
                                this.createPetalProfile(
                                    petalCount,
                                    seed
                                ),

                            swayAmplitude,

                            swaySpeed,

                            swayPhase:
                                this.random(
                                    0,
                                    Math.PI * 2
                                ),

                            secondaryPhase:
                                this.random(
                                    0,
                                    Math.PI * 2
                                ),

                            leafSide:
                                Math.random() <
                                    0.5
                                    ? -1
                                    : 1,

                            secondLeaf:
                                Math.random() <
                                0.70,

                            seed

                        }
                    );

                }

            }
        );


        // ======================================
        // Depth Order
        // ======================================

        this.flowers.sort(
            (
                a,
                b
            ) =>
                a.y -
                b.y
        );

    }


    // ==========================================
    // Petal Profile
    // ==========================================

    createPetalProfile(
        count,
        seed
    ) {

        const profile =
            [];


        for (
            let i = 0;
            i < count;
            i++
        ) {

            profile.push(
                {

                    angle:
                        this.random(
                            -0.052,
                            0.052
                        ),

                    width:
                        this.random(
                            0.82,
                            1.15
                        ),

                    length:
                        this.random(
                            0.84,
                            1.16
                        ),

                    distance:
                        this.random(
                            -0.55,
                            0.55
                        ),

                    curl:
                        this.random(
                            -0.045,
                            0.045
                        )

                }
            );

        }


        return profile;

    }


    // ==========================================
    // Animation Loop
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


                this.render();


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
    // Phase
    // ==========================================

    setPhase(phase) {

        if (!phase) return;


        this.phase =
            phase;

    }


    // ==========================================
    // Time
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

    }


    // ==========================================
    // Lighting
    // ==========================================

    getLighting() {

        switch (
            this.phase
        ) {


            case "SUNRISE":

                return {

                    brightness:
                        0.98,

                    saturation:
                        0.98,

                    warmth:
                        0.28,

                    petalBoost:
                        1.08,

                    greenBoost:
                        0.96,

                    rim:
                        0.12

                };


            case "MORNING":

                return {

                    brightness:
                        1.03,

                    saturation:
                        1,

                    warmth:
                        0.06,

                    petalBoost:
                        1.04,

                    greenBoost:
                        1,

                    rim:
                        0.04

                };


            case "DAY":

                return {

                    brightness:
                        1.06,

                    saturation:
                        1,

                    warmth:
                        0,

                    petalBoost:
                        1.02,

                    greenBoost:
                        1,

                    rim:
                        0

                };


            case "SUNSET":

                return {

                    brightness:
                        0.96,

                    saturation:
                        0.98,

                    warmth:
                        0.31,

                    petalBoost:
                        1.12,

                    greenBoost:
                        0.90,

                    rim:
                        0.17

                };


            case "DUSK":

                return {

                    brightness:
                        0.78,

                    saturation:
                        0.88,

                    warmth:
                        0.14,

                    petalBoost:
                        1.20,

                    greenBoost:
                        0.84,

                    rim:
                        0.20

                };


            case "BLUE_HOUR":

                return {

                    brightness:
                        0.70,

                    saturation:
                        0.82,

                    warmth:
                        0,

                    petalBoost:
                        1.25,

                    greenBoost:
                        0.80,

                    rim:
                        0.24

                };


            case "LATE_NIGHT":

                return {

                    brightness:
                        0.65,

                    saturation:
                        0.82,

                    warmth:
                        0,

                    petalBoost:
                        1.32,

                    greenBoost:
                        0.77,

                    rim:
                        0.28

                };


            case "NIGHT":

            default:

                return {

                    /*
                     * Hoa vẫn tối,
                     * nhưng nhìn ra được màu vàng.
                     */

                    brightness:
                        0.66,

                    saturation:
                        0.84,

                    warmth:
                        0,

                    petalBoost:
                        1.35,

                    greenBoost:
                        0.78,

                    rim:
                        0.30

                };

        }

    }


    // ==========================================
    // Render
    // ==========================================

    render() {

        if (!this.ctx) return;


        const ctx =
            this.ctx;


        ctx.clearRect(
            0,
            0,
            this.width,
            this.height
        );


        const lighting =
            this.getLighting();


        /*
         * Vị trí của "làn gió" hiện tại.
         *
         * -0.15 -> 1.15
         *
         * tức đi từ ngoài mép trái
         * sang ngoài mép phải.
         */

        const gustDuration =
            11.5;


        const gustProgress =
            (
                this.time %
                gustDuration
            ) /
            gustDuration;


        const gustCenter =
            -0.15 +
            gustProgress *
            1.30;


        for (
            const flower
            of this.flowers
        ) {

            this.drawSunflower(
                ctx,
                flower,
                lighting,
                gustCenter
            );

        }

    }


    // ==========================================
    // Flower
    // ==========================================

    drawSunflower(
        ctx,
        flower,
        lighting,
        gustCenter
    ) {

        // ======================================
        // Individual sway
        // ======================================

        const swayA =
            Math.sin(
                this.time *
                flower.swaySpeed +
                flower.swayPhase
            );


        const swayB =
            Math.sin(
                this.time *
                flower.swaySpeed *
                0.41 +
                flower.secondaryPhase
            );


        let sway =
            (
                swayA *
                0.68 +
                swayB *
                0.32
            ) *
            flower.swayAmplitude;


        // ======================================
        // Traveling Gust
        // ======================================

        /*
         * Khoảng cách của hoa với
         * tâm cơn gió.
         */

        const distance =
            flower.xRatio -
            gustCenter;


        /*
         * Gaussian envelope.
         *
         * Hoa gần tâm cơn gió
         * sẽ nghiêng nhiều nhất.
         */

        const envelope =
            Math.exp(
                -(
                    distance *
                    distance
                ) /
                0.010
            );


        /*
         * Hàng trước chịu gió rõ hơn.
         */

        const depthWind =
            flower.rowIndex === 2
                ? 1
                : flower.rowIndex === 1
                    ? 0.78
                    : 0.57;


        const gust =
            envelope *
            (
                4.6 *
                depthWind
            );


        sway +=
            gust;


        // ======================================
        // Draw
        // ======================================

        ctx.save();


        ctx.translate(
            flower.x,
            flower.y
        );


        ctx.scale(
            flower.scale,
            flower.scale
        );


        ctx.globalAlpha =
            flower.opacity;


        // ======================================
        // Stem / leaves
        // ======================================

        this.drawStem(
            ctx,
            flower,
            sway,
            lighting
        );


        // ======================================
        // Head position
        // ======================================

        ctx.translate(
            sway,
            -flower.stemHeight
        );


        ctx.rotate(
            flower.baseLean +
            flower.droop +
            sway *
            0.0065
        );


        ctx.scale(
            flower.headScale,
            flower.headScale
        );


        // ======================================
        // Flower Head
        // ======================================

        this.drawHead(
            ctx,
            flower,
            lighting
        );


        ctx.restore();

    }


    // ==========================================
    // Stem
    // ==========================================

    drawStem(
        ctx,
        flower,
        sway,
        lighting
    ) {

        const green =
            this.mixColor(
                [74, 126, 54],
                lighting,
                lighting.greenBoost
            );


        ctx.beginPath();


        ctx.moveTo(
            0,
            4
        );


        ctx.bezierCurveTo(

            flower.stemCurve *
            0.20,

            -flower.stemHeight *
            0.28,

            flower.stemCurve +
            sway *
            0.48,

            -flower.stemHeight *
            0.70,

            sway,

            -flower.stemHeight

        );


        ctx.lineWidth =
            flower.rowIndex === 2
                ? 2.25
                : flower.rowIndex === 1
                    ? 1.70
                    : 1.25;


        ctx.lineCap =
            "round";


        ctx.strokeStyle =
            green;


        ctx.stroke();


        // ======================================
        // Main Leaf
        // ======================================

        this.drawLeaf(

            ctx,

            sway *
            0.27,

            -flower.stemHeight *
            this.randomStable(
                flower.seed,
                0.34,
                0.45
            ),

            flower.leafSide,

            flower.rowIndex,

            lighting,

            1

        );


        // ======================================
        // Second Leaf
        // ======================================

        if (
            flower.secondLeaf
        ) {

            this.drawLeaf(

                ctx,

                sway *
                0.52,

                -flower.stemHeight *
                this.randomStable(
                    flower.seed +
                    7.31,
                    0.56,
                    0.68
                ),

                -flower.leafSide,

                flower.rowIndex,

                lighting,

                0.82

            );

        }

    }


    // ==========================================
    // Leaf
    // ==========================================

    drawLeaf(
        ctx,
        x,
        y,
        side,
        rowIndex,
        lighting,
        multiplier = 1
    ) {

        const length =
            (
                rowIndex === 2
                    ? 13
                    : rowIndex === 1
                        ? 10
                        : 7.5
            ) *
            multiplier;


        const width =
            length *
            0.43;


        ctx.save();


        ctx.translate(
            x,
            y
        );


        ctx.rotate(
            side *
            0.48
        );


        ctx.beginPath();


        ctx.moveTo(
            0,
            0
        );


        ctx.bezierCurveTo(

            side *
            width,

            -length *
            0.33,

            side *
            length *
            0.84,

            -length *
            0.56,

            side *
            length,

            -length *
            0.25

        );


        ctx.bezierCurveTo(

            side *
            length *
            0.72,

            length *
            0.04,

            side *
            width *
            0.62,

            length *
            0.15,

            0,

            0

        );


        ctx.fillStyle =
            this.mixColor(
                [74, 128, 55],
                lighting,
                lighting.greenBoost
            );


        ctx.fill();


        // ======================================
        // Leaf vein
        // ======================================

        ctx.beginPath();


        ctx.moveTo(
            0,
            0
        );


        ctx.lineTo(

            side *
            length *
            0.76,

            -length *
            0.25

        );


        ctx.lineWidth =
            0.45;


        ctx.strokeStyle =
            this.mixColor(
                [117, 153, 80],
                lighting,
                lighting.greenBoost
            );


        ctx.stroke();


        ctx.restore();

    }


    // ==========================================
    // Head
    // ==========================================

    drawHead(
        ctx,
        flower,
        lighting
    ) {

        // ======================================
        // Side perspective
        // ======================================

        const faceScaleX =
            flower.faceDirection === 0
                ? 1
                : 0.70;


        ctx.save();


        ctx.scale(
            faceScaleX,
            1
        );


        ctx.translate(
            flower.faceDirection *
            1.8,
            0
        );


        // ======================================
        // Bloom Scale
        // ======================================

        ctx.scale(
            flower.bloom,
            flower.bloom
        );


        // ======================================
        // Outer Petals
        // ======================================

        const backYellow =
            this.mixColor(
                [211, 143, 29],
                lighting,
                lighting.petalBoost *
                0.94
            );


        this.drawPetalRing(

            ctx,

            flower,

            9.5,

            3.4,

            backYellow,

            0.96,

            0.10

        );


        // ======================================
        // Main Petals
        // ======================================

        const yellow =
            this.mixColor(
                [244, 186, 48],
                lighting,
                lighting.petalBoost
            );


        this.drawPetalRing(

            ctx,

            flower,

            8.0,

            3.05,

            yellow,

            1,

            0

        );


        // ======================================
        // Center Outer
        // ======================================

        ctx.beginPath();


        ctx.arc(
            0,
            0,
            5.45,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            this.mixColor(
                [112, 73, 32],
                lighting,
                lighting.petalBoost *
                0.88
            );


        ctx.fill();


        // ======================================
        // Center Inner
        // ======================================

        ctx.beginPath();


        ctx.arc(
            -0.20,
            -0.15,
            3.90,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            this.mixColor(
                [63, 43, 24],
                lighting,
                lighting.petalBoost *
                0.94
            );


        ctx.fill();


        // ======================================
        // Seed Texture
        // ======================================

        this.drawSeedTexture(
            ctx,
            lighting
        );


        // ======================================
        // Moonlight Rim
        // ======================================

        if (
            lighting.rim >
            0
        ) {

            ctx.beginPath();


            ctx.arc(

                -0.85,
                -1.0,

                5.95,

                Math.PI *
                1.06,

                Math.PI *
                1.68

            );


            ctx.lineWidth =
                0.82;


            ctx.strokeStyle =
                `rgba(
                    255,
                    220,
                    137,
                    ${lighting.rim}
                )`;


            ctx.stroke();

        }


        ctx.restore();

    }


    // ==========================================
    // Petals
    // ==========================================

    drawPetalRing(
        ctx,
        flower,
        length,
        width,
        color,
        multiplier = 1,
        angleOffset = 0
    ) {

        const count =
            flower.petalCount;


        for (
            let i = 0;
            i < count;
            i++
        ) {

            const p =
                flower
                    .petalProfile[i];


            const angle =
                (
                    Math.PI *
                    2 /
                    count
                ) *
                i +
                p.angle +
                angleOffset;


            ctx.save();


            ctx.rotate(
                angle +
                p.curl
            );


            ctx.translate(
                0,
                p.distance
            );


            const realLength =
                length *
                p.length *
                multiplier;


            const realWidth =
                width *
                p.width *
                multiplier;


            /*
             * Pointed sunflower petal.
             */

            ctx.beginPath();


            ctx.moveTo(
                0,
                -2.6
            );


            ctx.bezierCurveTo(

                -realWidth *
                0.62,

                -realLength *
                0.47,

                -realWidth *
                0.34,

                -realLength *
                0.90,

                0,

                -realLength

            );


            ctx.bezierCurveTo(

                realWidth *
                0.34,

                -realLength *
                0.89,

                realWidth *
                0.59,

                -realLength *
                0.49,

                0,

                -2.6

            );


            ctx.closePath();


            ctx.fillStyle =
                color;


            ctx.fill();


            ctx.restore();

        }

    }


    // ==========================================
    // Seed Texture
    // ==========================================

    drawSeedTexture(
        ctx,
        lighting
    ) {

        const color =
            this.mixColor(
                [150, 100, 43],
                lighting,
                lighting.petalBoost *
                0.90
            );


        ctx.fillStyle =
            color;


        const dots = [

            [-2.2, -1.8],
            [-0.4, -2.4],
            [1.4, -1.8],

            [-2.6, -0.2],
            [-0.9, -0.5],
            [0.8, -0.3],
            [2.4, 0.0],

            [-2.0, 1.4],
            [-0.4, 1.4],
            [1.2, 1.5],
            [2.0, 1.8],

            [-0.5, 2.7],
            [0.9, 2.6]

        ];


        for (
            const [
                x,
                y
            ]
            of dots
        ) {

            ctx.beginPath();


            ctx.arc(
                x,
                y,
                0.48,
                0,
                Math.PI * 2
            );


            ctx.fill();

        }

    }


    // ==========================================
    // Color
    // ==========================================

    mixColor(
        rgb,
        lighting,
        boost = 1
    ) {

        let [
            r,
            g,
            b
        ] = rgb;


        const brightness =
            lighting.brightness *
            boost;


        r *= brightness;
        g *= brightness;
        b *= brightness;


        // ======================================
        // Saturation
        // ======================================

        const grey =
            (
                r +
                g +
                b
            ) /
            3;


        r =
            grey +
            (
                r -
                grey
            ) *
            lighting.saturation;


        g =
            grey +
            (
                g -
                grey
            ) *
            lighting.saturation;


        b =
            grey +
            (
                b -
                grey
            ) *
            lighting.saturation;


        // ======================================
        // Warmth
        // ======================================

        r +=
            lighting.warmth *
            24;


        g +=
            lighting.warmth *
            10;


        return `rgb(
            ${this.clamp255(r)},
            ${this.clamp255(g)},
            ${this.clamp255(b)}
        )`;

    }


    // ==========================================
    // Stable Random
    // ==========================================

    randomStable(
        seed,
        min,
        max
    ) {

        const value =
            Math.sin(
                seed *
                12.9898
            ) *
            43758.5453;


        const normalized =
            value -
            Math.floor(
                value
            );


        return (
            min +
            normalized *
            (
                max -
                min
            )
        );

    }


    // ==========================================
    // Helpers
    // ==========================================

    random(
        min,
        max
    ) {

        return (
            min +
            Math.random() *
            (
                max -
                min
            )
        );

    }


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


    clamp255(value) {

        return Math.round(
            this.clamp(
                value,
                0,
                255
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


        this.canvas =
            null;


        this.ctx =
            null;


        this.flowers =
            [];

    }

}