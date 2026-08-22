/**
 * ==========================================
 * Aurora 5.0
 * Cloud Manager
 * ------------------------------------------
 * Image Cloud System
 * Build 008
 *
 * - Transparent WebP cloud assets
 * - Spawn outside left edge
 * - Maximum 3 clouds
 * - Natural far / mid / near depth
 * - Anti-overlap
 * - Individual speeds
 * - Day / night lighting
 * - Lightweight animation
 * ==========================================
 */

class CloudManager {

    constructor(container) {

        this.container =
            container;


        this.running =
            false;


        this.layer =
            null;


        this.clouds =
            [];


        this.spawnTimer =
            null;


        this.initialTimers =
            [];


        this.phase =
            "NIGHT";


        this.progress =
            0;


        this.cycleProgress =
            0;


        // ======================================
        // Cloud Assets
        // ======================================

        this.images = [

            "assets/clouds/cloud-1.webp",

            "assets/clouds/cloud-2.webp",

            "assets/clouds/cloud-3.webp"

        ];


        // ======================================
        // Settings
        // ======================================

        /*
         * Quan trọng:
         * không để bầu trời quá đầy mây.
         */

        this.maxClouds =
            3;


        /*
         * Khoảng cách theo chiều dọc
         * giữa hai cụm mây.
         */

        this.minVerticalGap =
            72;


        /*
         * Mây chỉ xuất hiện trong
         * vùng trời này.
         */

        this.topMinRatio =
            0.12;


        this.topMaxRatio =
            0.48;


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


        this.createLayer();


        /*
         * Không đặt mây sẵn giữa trời.
         *
         * Từng cụm sẽ bắt đầu từ bên trái.
         */

        this.seedInitialClouds();


        /*
         * Sau khi hệ thống khởi động,
         * tiếp tục tạo mây theo chu kỳ.
         */

        this.scheduleSpawn();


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
    // Remove Old Cloud Systems
    // ==========================================

    removeExisting() {

        const selectors = [

            "#cloud-layer",

            ".cloud-wrapper",

            ".aurora-cloud-layer",

            "#aurora-cloud-layer"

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
    // Create Layer
    // ==========================================

    createLayer() {

        const layer =
            document.createElement(
                "div"
            );


        layer.id =
            "cloud-layer";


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
                    "18"

            }
        );


        this.container.appendChild(
            layer
        );


        this.layer =
            layer;

    }


    // ==========================================
    // Initial Clouds
    // ==========================================

    seedInitialClouds() {

        if (!this.running) return;


        this.clearInitialTimers();


        /*
         * Chỉ 3 cụm.
         *
         * Tất cả đều bắt đầu từ bên trái,
         * không hiện trực tiếp giữa màn hình.
         */

        const count =
            3;


        for (
            let i = 0;
            i < count;
            i++
        ) {

            const delay =

                1800 +

                i *
                5200 +

                Math.random() *
                1800;


            const timer =
                setTimeout(
                    () => {

                        this.initialTimers =
                            this.initialTimers.filter(
                                item =>
                                    item !== timer
                            );


                        if (!this.running) return;


                        if (
                            this.clouds.length >=
                            this.maxClouds
                        ) {

                            return;

                        }


                        this.spawn();

                    },
                    delay
                );


            this.initialTimers.push(
                timer
            );

        }

    }


    // ==========================================
    // Schedule New Cloud
    // ==========================================

    scheduleSpawn() {

        if (!this.running) return;


        clearTimeout(
            this.spawnTimer
        );


        /*
         * Khoảng 7 → 12.5 giây.
         */

        const delay =

            7000 +

            Math.random() *
            5500;


        this.spawnTimer =
            setTimeout(
                () => {

                    this.spawnTimer =
                        null;


                    if (!this.running) return;


                    if (
                        this.clouds.length <
                        this.maxClouds
                    ) {

                        const look =
                            this.getPhaseLook();


                        /*
                         * Ban đêm ít mây hơn ban ngày.
                         */

                        if (
                            Math.random() <=
                            look.spawnChance
                        ) {

                            this.spawn();

                        }

                    }


                    this.scheduleSpawn();

                },
                delay
            );

    }


    // ==========================================
    // Spawn
    // ==========================================

    spawn() {

        if (!this.running) return;

        if (!this.layer) return;

        if (!this.container) return;


        if (
            this.clouds.length >=
            this.maxClouds
        ) {

            return;

        }


        const width =
            this.container
                .clientWidth;


        const height =
            this.container
                .clientHeight;


        if (
            width <= 0 ||
            height <= 0
        ) {

            return;

        }


        // ======================================
        // Depth
        // ======================================

        const depth =
            this.pickDepth();


        // ======================================
        // Cloud Size
        // ======================================

        const cloudWidth =
            this.getCloudWidth(
                width,
                depth
            );


        // ======================================
        // Y Position
        // ======================================

        const top =
            this.pickCloudTop(
                height
            );


        // ======================================
        // Asset
        // ======================================

        const imagePath =
            this.pickImage(
                depth
            );


        // ======================================
        // Element
        // ======================================

        const element =
            document.createElement(
                "img"
            );


        element.className =
            "aurora-cloud-image";


        element.alt =
            "";


        element.draggable =
            false;


        element.src =
            imagePath;


        element.dataset.depth =
            depth;


        // ======================================
        // Horizontal Start / End
        // ======================================

        /*
         * Bắt đầu hoàn toàn ngoài mép trái.
         */

        const startX =

            -cloudWidth -

            this.random(
                45,
                130
            );


        /*
         * Đi ra hoàn toàn khỏi bên phải.
         */

        const endX =

            width +

            cloudWidth +

            this.random(
                60,
                140
            );


        // ======================================
        // Duration
        // ======================================

        const duration =
            this.getDuration(
                depth
            );


        // ======================================
        // Individual Motion
        // ======================================

        const driftAmplitude =
            this.getDriftAmplitude(
                depth
            );


        const driftSpeed =
            this.random(
                0.055,
                0.11
            );


        const driftPhase =
            this.random(
                0,
                Math.PI * 2
            );


        // ======================================
        // Look
        // ======================================

        const phaseLook =
            this.getPhaseLook();


        const depthLook =
            this.getDepthLook(
                depth
            );


        const baseOpacity =
            phaseLook.opacity *
            depthLook.opacity;


        // ======================================
        // Style
        // ======================================

        Object.assign(
            element.style,
            {

                position:
                    "absolute",

                left:
                    `${startX}px`,

                top:
                    `${top}px`,

                width:
                    `${cloudWidth}px`,

                height:
                    "auto",

                display:
                    "block",

                opacity:
                    `${baseOpacity}`,

                pointerEvents:
                    "none",

                userSelect:
                    "none",

                transform:
                    "translate3d(0,0,0)",

                transformOrigin:
                    "50% 50%",

                filter:
                    this.buildFilter(
                        phaseLook,
                        depthLook
                    ),

                zIndex:
                    `${depthLook.zIndex}`,

                willChange:
                    "transform, opacity, filter"

            }
        );


        // ======================================
        // Load Error
        // ======================================

        element.onerror =
            () => {

                this.removeCloud(
                    cloud
                );

            };


        this.layer.appendChild(
            element
        );


        // ======================================
        // Cloud Object
        // ======================================

        const cloud = {

            element,

            depth,

            width:
                cloudWidth,

            top,

            startX,

            endX,

            duration,

            startedAt:
                performance.now(),

            driftAmplitude,

            driftSpeed,

            driftPhase,

            baseOpacity,

            raf:
                null

        };


        this.clouds.push(
            cloud
        );


        // ======================================
        // Animate
        // ======================================

        this.animateCloud(
            cloud
        );

    }


    // ==========================================
    // Pick Depth
    // ==========================================

    pickDepth() {

        const roll =
            Math.random();


        /*
         * Chủ yếu mây xa + trung.
         *
         * Mây gần hiếm hơn.
         */

        if (
            roll <
            0.34
        ) {

            return "far";

        }


        if (
            roll <
            0.82
        ) {

            return "mid";

        }


        return "near";

    }


    // ==========================================
    // Cloud Width
    // ==========================================

    getCloudWidth(
        containerWidth,
        depth
    ) {

        let width;


        switch (
            depth
        ) {


            // ==================================
            // Far
            // ==================================

            case "far":

                width =
                    this.random(
                        containerWidth *
                        0.085,

                        containerWidth *
                        0.11
                    );

                break;


            // ==================================
            // Near
            // ==================================

            case "near":

                width =
                    this.random(
                        containerWidth *
                        0.17,

                        containerWidth *
                        0.21
                    );

                break;


            // ==================================
            // Mid
            // ==================================

            case "mid":

            default:

                width =
                    this.random(
                        containerWidth *
                        0.12,

                        containerWidth *
                        0.16
                    );

                break;

        }


        /*
         * Giữ giới hạn hợp lý
         * trên màn hình cực lớn.
         */

        return Math.min(
            width,
            390
        );

    }


    // ==========================================
    // Duration
    // ==========================================

    getDuration(depth) {

        /*
         * Mây xa chuyển động chậm hơn.
         */

        switch (
            depth
        ) {


            case "far":

                return this.random(
                    165,
                    205
                );


            case "near":

                return this.random(
                    105,
                    140
                );


            case "mid":

            default:

                return this.random(
                    130,
                    170
                );

        }

    }


    // ==========================================
    // Vertical Drift
    // ==========================================

    getDriftAmplitude(depth) {

        switch (
            depth
        ) {

            case "far":

                return this.random(
                    1.5,
                    3.5
                );


            case "near":

                return this.random(
                    4,
                    8
                );


            case "mid":

            default:

                return this.random(
                    2.5,
                    5.5
                );

        }

    }


    // ==========================================
    // Top Position
    // ==========================================

    pickCloudTop(
        containerHeight
    ) {

        const min =
            containerHeight *
            this.topMinRatio;


        const max =
            containerHeight *
            this.topMaxRatio;


        /*
         * Thử nhiều vị trí.
         *
         * Nếu quá gần mây khác
         * thì thử lại.
         */

        for (
            let attempt = 0;
            attempt < 14;
            attempt++
        ) {

            const candidate =
                this.random(
                    min,
                    max
                );


            const collision =
                this.clouds.some(
                    cloud => {

                        /*
                         * Chỉ quan tâm cloud
                         * vẫn còn trong scene.
                         */

                        if (
                            !cloud.element ||
                            !cloud.element.isConnected
                        ) {

                            return false;

                        }


                        const distance =
                            Math.abs(
                                cloud.top -
                                candidate
                            );


                        return (
                            distance <
                            this.minVerticalGap
                        );

                    }
                );


            if (!collision) {

                return candidate;

            }

        }


        /*
         * Không tìm được vị trí lý tưởng
         * thì vẫn cho spawn ngẫu nhiên.
         */

        return this.random(
            min,
            max
        );

    }


    // ==========================================
    // Pick Image
    // ==========================================

    pickImage(depth) {

        /*
         * cloud-1:
         * mảnh hơn, hợp mây xa.
         *
         * cloud-2:
         * khối trung.
         *
         * cloud-3:
         * rộng hơn, hợp mây gần.
         *
         * Có chút random để không lặp máy móc.
         */

        switch (
            depth
        ) {


            case "far":

                return (
                    Math.random() <
                    0.76
                )
                    ? this.images[0]
                    : this.images[1];


            case "near":

                return (
                    Math.random() <
                    0.74
                )
                    ? this.images[2]
                    : this.images[1];


            case "mid":

            default:

                return (
                    Math.random() <
                    0.64
                )
                    ? this.images[1]
                    : (
                        Math.random() <
                        0.5
                            ? this.images[0]
                            : this.images[2]
                    );

        }

    }


    // ==========================================
    // Animate Cloud
    // ==========================================

    animateCloud(cloud) {

        if (!cloud) return;


        const frame =
            now => {

                if (!this.running) {

                    return;

                }


                if (
                    !cloud.element ||
                    !cloud.element.isConnected
                ) {

                    return;

                }


                const elapsed =
                    (
                        now -
                        cloud.startedAt
                    ) /
                    1000;


                let t =
                    elapsed /
                    cloud.duration;


                t =
                    this.clamp(
                        t,
                        0,
                        1
                    );


                // ==================================
                // Horizontal
                // ==================================

                const x =
                    this.lerp(
                        cloud.startX,
                        cloud.endX,
                        t
                    );


                // ==================================
                // Vertical
                // ==================================

                const y =
                    Math.sin(
                        elapsed *
                        cloud.driftSpeed +
                        cloud.driftPhase
                    ) *
                    cloud.driftAmplitude;


                // ==================================
                // Apply
                // ==================================

                cloud.element.style.transform =
                    `
                    translate3d(
                        ${x - cloud.startX}px,
                        ${y}px,
                        0
                    )
                    `;


                // ==================================
                // Finish
                // ==================================

                if (
                    t >= 1
                ) {

                    this.removeCloud(
                        cloud
                    );

                    return;

                }


                cloud.raf =
                    requestAnimationFrame(
                        frame
                    );

            };


        cloud.raf =
            requestAnimationFrame(
                frame
            );

    }


    // ==========================================
    // Remove Cloud
    // ==========================================

    removeCloud(cloud) {

        if (!cloud) return;


        if (
            cloud.raf !== null
        ) {

            cancelAnimationFrame(
                cloud.raf
            );

        }


        cloud.raf =
            null;


        cloud.element?.remove();


        cloud.element =
            null;


        const index =
            this.clouds.indexOf(
                cloud
            );


        if (
            index !== -1
        ) {

            this.clouds.splice(
                index,
                1
            );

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


        this.refreshCloudLook();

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


        this.refreshCloudLook();

    }


    // ==========================================
    // Refresh Cloud Appearance
    // ==========================================

    refreshCloudLook() {

        const phaseLook =
            this.getPhaseLook();


        for (
            const cloud
            of this.clouds
        ) {

            if (!cloud.element) {

                continue;

            }


            const depthLook =
                this.getDepthLook(
                    cloud.depth
                );


            const opacity =
                phaseLook.opacity *
                depthLook.opacity;


            cloud.baseOpacity =
                opacity;


            cloud.element.style.opacity =
                opacity;


            cloud.element.style.filter =
                this.buildFilter(
                    phaseLook,
                    depthLook
                );

        }

    }


    // ==========================================
    // Depth Look
    // ==========================================

    getDepthLook(depth) {

        switch (
            depth
        ) {


            case "far":

                return {

                    opacity:
                        0.68,

                    brightness:
                        0.92,

                    saturation:
                        0.90,

                    zIndex:
                        1

                };


            case "near":

                return {

                    opacity:
                        1,

                    brightness:
                        1,

                    saturation:
                        1,

                    zIndex:
                        3

                };


            case "mid":

            default:

                return {

                    opacity:
                        0.84,

                    brightness:
                        0.96,

                    saturation:
                        0.95,

                    zIndex:
                        2

                };

        }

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

                    opacity:
                        0.64,

                    brightness:
                        1.04,

                    saturation:
                        0.96,

                    sepia:
                        0.08,

                    hue:
                        -5,

                    spawnChance:
                        0.88

                };


            // ==================================
            // Morning
            // ==================================

            case "MORNING":

                return {

                    opacity:
                        0.70,

                    brightness:
                        1.04,

                    saturation:
                        0.98,

                    sepia:
                        0,

                    hue:
                        0,

                    spawnChance:
                        0.92

                };


            // ==================================
            // Day
            // ==================================

            case "DAY":

                return {

                    opacity:
                        0.74,

                    brightness:
                        1.04,

                    saturation:
                        1,

                    sepia:
                        0,

                    hue:
                        0,

                    spawnChance:
                        0.95

                };


            // ==================================
            // Sunset
            // ==================================

            case "SUNSET":

                return {

                    opacity:
                        0.64,

                    brightness:
                        0.93,

                    saturation:
                        0.92,

                    sepia:
                        0.15,

                    hue:
                        -8,

                    spawnChance:
                        0.84

                };


            // ==================================
            // Dusk
            // ==================================

            case "DUSK":

                return {

                    opacity:
                        0.52,

                    brightness:
                        0.70,

                    saturation:
                        0.76,

                    sepia:
                        0.06,

                    hue:
                        5,

                    spawnChance:
                        0.72

                };


            // ==================================
            // Blue Hour
            // ==================================

            case "BLUE_HOUR":

                return {

                    opacity:
                        0.45,

                    brightness:
                        0.58,

                    saturation:
                        0.68,

                    sepia:
                        0,

                    hue:
                        8,

                    spawnChance:
                        0.66

                };


            // ==================================
            // Late Night
            // ==================================

            case "LATE_NIGHT":

                return {

                    opacity:
                        0.35,

                    brightness:
                        0.45,

                    saturation:
                        0.56,

                    sepia:
                        0,

                    hue:
                        11,

                    spawnChance:
                        0.52

                };


            // ==================================
            // Night
            // ==================================

            case "NIGHT":

            default:

                return {

                    /*
                     * Asset mới đã xanh-xám,
                     * nên không làm nó quá mờ.
                     */

                    opacity:
                        0.42,

                    brightness:
                        0.50,

                    saturation:
                        0.62,

                    sepia:
                        0,

                    hue:
                        10,

                    spawnChance:
                        0.68

                };

        }

    }


    // ==========================================
    // Filter
    // ==========================================

    buildFilter(
        phase,
        depth
    ) {

        const brightness =
            phase.brightness *
            depth.brightness;


        const saturation =
            phase.saturation *
            depth.saturation;


        return `
            brightness(${brightness})
            saturate(${saturation})
            sepia(${phase.sepia})
            hue-rotate(${phase.hue}deg)
        `;

    }


    // ==========================================
    // Resize
    // ==========================================

    handleResize() {

        if (!this.running) return;


        /*
         * Xóa cloud hiện tại để tránh
         * trajectory sai sau resize.
         */

        const existing =
            [...this.clouds];


        existing.forEach(
            cloud =>
                this.removeCloud(
                    cloud
                )
        );


        this.clearInitialTimers();


        /*
         * Spawn lại tự nhiên.
         */

        this.seedInitialClouds();

    }


    // ==========================================
    // Clear Initial Timers
    // ==========================================

    clearInitialTimers() {

        for (
            const timer
            of this.initialTimers
        ) {

            clearTimeout(
                timer
            );

        }


        this.initialTimers =
            [];

    }


    // ==========================================
    // Helpers
    // ==========================================

    random(min, max) {

        return (
            min +
            Math.random() *
            (
                max -
                min
            )
        );

    }


    lerp(
        start,
        end,
        t
    ) {

        return (
            start +
            (
                end -
                start
            ) *
            t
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


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running =
            false;


        // ======================================
        // Timers
        // ======================================

        clearTimeout(
            this.spawnTimer
        );


        this.spawnTimer =
            null;


        this.clearInitialTimers();


        // ======================================
        // Clouds
        // ======================================

        const existing =
            [...this.clouds];


        existing.forEach(
            cloud =>
                this.removeCloud(
                    cloud
                )
        );


        this.clouds =
            [];


        // ======================================
        // Resize
        // ======================================

        window.removeEventListener(
            "resize",
            this.resizeHandler
        );


        // ======================================
        // Layer
        // ======================================

        this.layer?.remove();


        this.layer =
            null;

    }

}