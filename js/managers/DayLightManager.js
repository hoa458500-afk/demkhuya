/**
 * ==========================================
 * Aurora Engine
 * Day Light Manager
 * ------------------------------------------
 * Global sunrise / daylight atmosphere.
 * Build 002
 * ==========================================
 */

class DayLightManager {

    constructor(container) {

        this.container = container;

        this.atmosphereLayer = null;

        this.foregroundLayer = null;

        this.running = false;

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        if (this.running) return;

        if (!this.container) return;


        this.running = true;


        // ======================================
        // Horizon Atmosphere
        // ======================================

        this.atmosphereLayer =
            document.createElement("div");

        this.atmosphereLayer.id =
            "daylight-atmosphere";

        this.atmosphereLayer.setAttribute(
            "aria-hidden",
            "true"
        );


        // ======================================
        // Foreground Lighting
        // ======================================

        this.foregroundLayer =
            document.createElement("div");

        this.foregroundLayer.id =
            "daylight-foreground";

        this.foregroundLayer.setAttribute(
            "aria-hidden",
            "true"
        );


        this.container.appendChild(
            this.atmosphereLayer
        );

        this.container.appendChild(
            this.foregroundLayer
        );

    }


    // ==========================================
    // Time Progress
    // ==========================================

    setTimeProgress(
        progress,
        phase = "NIGHT",
        cycleProgress = 0
    ) {

        if (!this.container) return;


        const p =
            this.clamp(progress);


        // ======================================
        // DAYLIGHT
        // ======================================

        let daylight =
            (
                p - 0.46
            ) /
            (
                0.92 - 0.46
            );


        daylight =
            this.smoothstep(
                this.clamp(daylight)
            );


        // ======================================
        // SUNRISE
        // ======================================

        let sunrise =
            1 -
            Math.abs(
                cycleProgress - 0.50
            ) /
            0.11;


        sunrise =
            this.smoothstep(
                this.clamp(sunrise)
            );


        // ======================================
        // SUNSET
        // ======================================

        let sunset =
            1 -
            Math.abs(
                cycleProgress - 0.90
            ) /
            0.10;


        sunset =
            this.smoothstep(
                this.clamp(sunset)
            );


        // ======================================
        // MORNING / DAY
        // ======================================

        let morning =
            (
                p - 0.76
            ) /
            (
                0.92 - 0.76
            );


        morning =
            this.smoothstep(
                this.clamp(morning)
            );


        // ======================================
        // Global Scene Lighting
        // ======================================

        const brightness =
            0.72 +
            daylight * 0.28;


        const saturation =
            0.78 +
            daylight * 0.22;


        const contrast =
            0.94 +
            daylight * 0.06;


        // ======================================
        // Morning / Evening Direction
        // ======================================

        const evening =
            cycleProgress >= 0.78;


        const lightX =
            evening
                ? "18%"
                : "82%";


        const lightAngle =
            evening
                ? "248deg"
                : "112deg";


        // ======================================
        // Horizon Colors
        // ======================================

        const horizonColor =
            evening
                ? "238, 112, 115"
                : "255, 184, 132";


        const horizonStrength =
            evening
                ? sunset * 0.42
                : sunrise * 0.34;


        // ======================================
        // Warm Light
        // ======================================

        const warmLight =
            Math.max(
                sunrise,
                sunset
            );


        const warmOpacity =
            warmLight * 0.48;


        const foregroundWarm =
            warmLight * 0.25;


        const dayWash =
            morning * 0.12;


        // ======================================
        // Apply
        // ======================================

        this.container.style.setProperty(
            "--aurora-daylight",
            daylight
        );


        this.container.style.setProperty(
            "--aurora-sunrise-light",
            sunrise
        );


        this.container.style.setProperty(
            "--aurora-sunset-light",
            sunset
        );


        this.container.style.setProperty(
            "--aurora-morning-light",
            morning
        );


        this.container.style.setProperty(
            "--aurora-scene-brightness",
            brightness
        );


        this.container.style.setProperty(
            "--aurora-scene-saturation",
            saturation
        );


        this.container.style.setProperty(
            "--aurora-scene-contrast",
            contrast
        );


        this.container.style.setProperty(
            "--aurora-warm-light-opacity",
            warmOpacity
        );


        this.container.style.setProperty(
            "--aurora-day-wash-opacity",
            dayWash
        );


        this.container.style.setProperty(
            "--aurora-foreground-warm",
            foregroundWarm
        );


        this.container.style.setProperty(
            "--aurora-light-x",
            lightX
        );


        this.container.style.setProperty(
            "--aurora-light-angle",
            lightAngle
        );


        this.container.style.setProperty(
            "--aurora-horizon-color",
            horizonColor
        );


        this.container.style.setProperty(
            "--aurora-horizon-strength",
            horizonStrength
        );

    }


    // ==========================================
    // Clamp
    // ==========================================

    clamp(value) {

        return Math.max(
            0,
            Math.min(
                1,
                value
            )
        );

    }


    // ==========================================
    // Smoothstep
    // ==========================================

    smoothstep(value) {

        return (
            value *
            value *
            (
                3 -
                2 * value
            )
        );

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running = false;


        this.atmosphereLayer?.remove();

        this.foregroundLayer?.remove();


        this.atmosphereLayer = null;

        this.foregroundLayer = null;

    }

}