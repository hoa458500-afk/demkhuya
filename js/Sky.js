/**
 * ==========================================
 * Aurora 4.0
 * Sky
 * Build 003
 * ==========================================
 */

class Sky {

    constructor(container) {

    this.container = container;

    this.running = false;

    this.timers = [];

    this.sun = null;

    this.moon = null;
    this.stars = null;
    this.shootingStars = null;
    this.clouds = null;
    this.milkyWay = null;
    this.dust = null;
    this.treeWind = null;
    this.lunaMoth = null;
    this.firefly = null;
    this.bird = null;
    this.leaf = null;
    this.grass = null;
    this.flower = null;
    this.butterfly = null;
    this.cat = null;
    this.ground = null;
    this.dayLight = null;
    this.nightAtmosphere = null;
    this.treeLayer = null;
    this.timeEngine = null;
    this.lastLightingUpdate = 0;
    this.lightingInterval = 33;

}

    init() {

    if (this.running) return;

    if (!this.container) return;

    this.running = true;

    this.timeEngine =
    new TimeEngine();

this.timeEngine.onPhaseChange =
    (phase) => {

        this.updateTimePhase(phase);

    };

this.timeEngine.onUpdate =
    (
        progress,
        phase,
        cycleProgress
    ) => {

        this.updateTimeLighting(
            progress,
            phase,
            cycleProgress
        );

    };

this.timeEngine.init();

// ==========================================
// Night Atmosphere
// ==========================================

this.nightAtmosphere =
    new NightAtmosphereManager(
        this.container
    );


this.nightAtmosphere.init();


this.nightAtmosphere.setTimeProgress(
    this.timeEngine?.cycleProgress ?? 0
);

// ==========================================
// Ground / Hills
// ==========================================

this.ground =
    new GroundManager(
        this.container
    );

this.ground.init();


// Đồng bộ ánh sáng ngay lập tức.

this.ground.setTimeProgress(
    this.timeEngine?.progress ?? 0
);

// ==========================================
// Day Light
// ==========================================

this.dayLight =
    new DayLightManager(
        this.container
    );

this.dayLight.init();

this.dayLight.setTimeProgress(
    this.timeEngine?.progress ?? 0,
    this.timeEngine?.phase ?? "NIGHT",
    this.timeEngine?.cycleProgress ?? 0
);

// ==========================================
// Sun
// ==========================================

this.sun =
    new Sun(
        this.container
    );

this.sun.init();


// Đồng bộ ngay vị trí mặt trời
// với thời gian hiện tại.

this.updateSunTime(
    this.timeEngine.progress
);

    this.timers.push(
        setTimeout(() => {

            if (!this.running) return;

            this.createMoon();

        }, 300)
    );

    this.timers.push(
        setTimeout(() => {

            if (!this.running) return;

            this.createStars();

        }, 800)
    );

    this.timers.push(
        setTimeout(() => {

            if (!this.running) return;

            this.createDust();

        }, 1200)
    );

    this.timers.push(
        setTimeout(() => {

            if (!this.running) return;

            this.createTree();

        }, 1500)
    );

    this.timers.push(
        setTimeout(() => {

            if (!this.running) return;

            this.createMilkyWay();

        }, 1800)
    );

    this.timers.push(
        setTimeout(() => {

            if (!this.running) return;

            this.createClouds();

        }, 3000)
    );

    this.shootingStars = new ShootingStarManager(this.container);
    this.shootingStars.init();

    this.lunaMoth = new LunaMothManager(this.container);
    this.lunaMoth.init();

    this.firefly = new FireflyManager(
    this.container
);

this.firefly.init();


this.bird = new BirdManager(
    this.container
);

this.bird.init();

this.bird.setPhase(
    this.timeEngine?.phase ?? "NIGHT"
);

this.hiddenMoment =
    new HiddenMomentManager(
        this.container
    );

this.hiddenMoment.init();


// ==========================================
// Leaf
// ==========================================

this.leaf = new LeafManager(
    this.container
);

this.leaf.init();

this.leaf.setPhase(
    this.timeEngine?.phase ?? "NIGHT"
);

// ==========================================
// Grass
// ==========================================

this.grass =
    new GrassManager(
        this.container
    );

this.grass.init();


// Đồng bộ ánh sáng cỏ
// với thời gian hiện tại.

this.grass.setTimeProgress(
    this.timeEngine?.progress ?? 0
);

// ==========================================
// Flowers
// ==========================================

this.flower =
    new FlowerManager(
        this.container
    );

this.flower.init();


// Đồng bộ hoa với thời gian hiện tại.

this.flower.setTimeProgress(
    this.timeEngine?.progress ?? 0
);

// ==========================================
// Butterfly
// ==========================================

this.butterfly =
    new ButterflyManager(
        this.container
    );

this.butterfly.init();


// ButterflyManager được tạo
// sau TimeEngine nên sync phase
// ngay lập tức.

this.butterfly.setPhase(
    this.timeEngine?.phase ?? "NIGHT"
);

// ==========================================
// Cat
// ==========================================

this.cat =
    new CatManager(
        this.container
    );

this.cat.init();


// Sync với TimeEngine ngay khi tạo.

this.cat.setPhase(
    this.timeEngine?.phase ?? "NIGHT"
);

}

    createMoon() {

        this.moon = new Moon(this.container);

        this.moon.init();

    }

    createStars() {

    this.stars = new StarsManager(this.container);

    this.stars.init();

}

createMilkyWay() {

    this.milkyWay =
        new MilkyWayManager(this.container);

    this.milkyWay.init();

}

createClouds() {

    this.clouds =
        new CloudManager(this.container);

    this.clouds.init();

}

updateTimePhase(phase) {

    if (!this.container) return;


    this.container.dataset.timePhase =
        phase.toLowerCase();


    // =====================================
    // Shooting Stars
    // =====================================

    this.shootingStars?.setPhase(
        phase
    );


    // =====================================
    // Luna Moth
    // =====================================

    this.lunaMoth?.setPhase(
        phase
    );


    // =====================================
    // Birds
    // Chỉ hoạt động ban ngày
    // =====================================

    this.bird?.setPhase(
        phase
    );

    // =====================================
// Leaves
// Daylight only
// =====================================

this.leaf?.setPhase(
    phase
);

// =====================================
// Butterfly
// Morning / Day only
// =====================================

this.butterfly?.setPhase(
    phase
);

// =====================================
// Cat
// Morning / Day only
// =====================================

this.cat?.setPhase(
    phase
);

// ======================================
    // Hidden Moment
    // ======================================

    this.hiddenMoment?.setPhase(
        phase
    );

}

updateTimeLighting(
    progress,
    phase =
        this.timeEngine?.phase ??
        "NIGHT",
    cycleProgress =
        this.timeEngine?.cycleProgress ??
        0
) {

    const now =
    performance.now();


// ==========================================
// Celestial Motion
// Keep at full FPS
// ==========================================

this.updateSunTime(
    progress,
    cycleProgress
);

this.updateMoonTime(
    cycleProgress
);


// ==========================================
// Heavy lighting only ~30 FPS
// ==========================================

if (
    now -
    this.lastLightingUpdate <
    this.lightingInterval
) {

    return;

}


this.lastLightingUpdate =
    now;

    if (!this.container) return;

    const colors =
    this.getTimeColors(
        cycleProgress
    );

    this.container.style.setProperty(
        "--aurora-sky-top",
        colors.top
    );

    this.container.style.setProperty(
        "--aurora-sky-bottom",
        colors.bottom
    );

    this.container.style.setProperty(
        "--aurora-sky-light",
        colors.opacity
    );

    // ==========================================
// Moon / Stars
// Full Day-Night Cycle
// ==========================================

this.updateMoonTime(
    cycleProgress
);

this.updateMoonAtmosphere(
    cycleProgress
);

this.updateStarsTime(
    cycleProgress
);

this.nightAtmosphere?.setTimeProgress(
    cycleProgress
);

    this.firefly?.setTimeProgress(
    progress,
    phase,
    cycleProgress
);

    this.updateCloudLighting(
    progress
);

this.updateSunTime(
    progress,
    cycleProgress
);

this.grass?.setTimeProgress(
    progress
);

this.flower?.setTimeProgress(
    progress
);

this.ground?.setTimeProgress(
    progress
);

this.dayLight?.setTimeProgress(
    progress,
    phase,
    cycleProgress
);

}

updateSunTime(
    progress,
    cycleProgress = 0
) {

    if (!this.sun?.layer) return;


    const cycle =
        Math.max(
            0,
            Math.min(
                1,
                cycleProgress
            )
        );


    const pathStart =
        0.42;


    const pathEnd =
        0.935;


    // ======================================
    // Hidden
    // ======================================

    if (
        cycle <
            pathStart ||
        cycle >
            pathEnd
    ) {

        this.sun.layer.style.setProperty(
            "--aurora-sun-opacity",
            0
        );


        this.sun.layer.style.setProperty(
            "--aurora-sun-atmosphere-opacity",
            0
        );


        return;

    }


    // ======================================
    // Path
    // ======================================

    let path =
        (
            cycle -
            pathStart
        ) /
        (
            pathEnd -
            pathStart
        );


    path =
        Math.max(
            0,
            Math.min(
                1,
                path
            )
        );


    const arc =
        Math.sin(
            Math.PI *
            path
        );


    const x =
        -60 *
        path;


    /*
     * -54vh:
     * cao vừa phải,
     * không đưa Sun sát mép trên.
     */

    const y =
        -54 *
        arc;


    // ======================================
    // Visibility
    // ======================================

    let appearance = 1;


    // Sunrise fade

    if (
        path < 0.08
    ) {

        let t =
            path /
            0.08;


        t =
            t *
            t *
            (
                3 -
                2 * t
            );


        appearance = t;

    }


    // Sunset fade

    else if (
        path > 0.92
    ) {

        let t =
            (
                path -
                0.92
            ) /
            0.08;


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


        appearance =
            1 - t;

    }


    // ======================================
    // Horizon Warmth
    // ======================================

    /*
     * arc = 0:
     * gần đường chân trời.
     *
     * arc = 1:
     * đang ở cao nhất.
     */

    const horizon =
        1 -
        arc;


    const atmosphereOpacity =
        appearance *
        (
            0.13 +
            horizon *
            0.23
        );


    const glowOpacity =
        appearance *
        (
            0.50 +
            horizon *
            0.22
        );


    const scale =
        0.96 +
        horizon *
        0.04;


    // ======================================
    // Apply
    // ======================================

    this.sun.layer.style.setProperty(
        "--aurora-sun-opacity",
        appearance
    );


    this.sun.layer.style.setProperty(
        "--aurora-sun-x",
        `${x}vw`
    );


    this.sun.layer.style.setProperty(
        "--aurora-sun-y",
        `${y}vh`
    );


    this.sun.layer.style.setProperty(
        "--aurora-sun-scale",
        scale
    );


    this.sun.layer.style.setProperty(
        "--aurora-sun-atmosphere-opacity",
        atmosphereOpacity
    );


    this.sun.layer.style.setProperty(
        "--aurora-sun-glow-opacity",
        glowOpacity
    );

}

updateMoonTime(
    cycleProgress = 0
) {

    if (
        !this.moon?.element ||
        !this.moon?.layer
    ) {

        return;

    }


    const cycle =
        Math.max(
            0,
            Math.min(
                1,
                cycleProgress
            )
        );


    // ======================================
    // Continuous Moon Clock
    // ======================================

    let moonClock =
        cycle;


    /*
     * Moon mọc cuối chu kỳ,
     * đi xuyên qua mốc 1 → 0.
     */

    if (
        cycle < 0.90
    ) {

        moonClock += 1;

    }


    // ======================================
    // Moon Path
    // ======================================

    /*
     * 0.90 = mọc lúc DUSK
     *
     * 1.46 = lặn vào cuối BLUE HOUR
     *
     * Không kéo tới 1.52 nữa,
     * vì như vậy Moon còn tồn tại
     * quá lâu khi Sun đã bắt đầu mọc.
     */

    const pathStart =
        0.90;


    const pathEnd =
        1.46;


    let path =
        (
            moonClock -
            pathStart
        ) /
        (
            pathEnd -
            pathStart
        );


    path =
        Math.max(
            0,
            Math.min(
                1,
                path
            )
        );


    // ======================================
    // Horizontal Movement
    // ======================================

    const x =
        -60 *
        path;


    // ======================================
    // Natural Arc
    // ======================================

    const arc =
        Math.sin(
            Math.PI *
            path
        );


    /*
     * Cao nhất giữa đêm.
     *
     * Khi tới cuối path,
     * Moon hạ đúng về chân trời.
     */

    const y =
        -52 *
        arc;


    // ======================================
    // Visibility
    // ======================================

    let opacity = 0;


    // ======================================
    // DUSK - Moon Rise
    // ======================================

    if (
        cycle >= 0.90
    ) {

        let t =
            (
                cycle -
                0.90
            ) /
            (
                0.97 -
                0.90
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


        opacity = t;

    }


    // ======================================
    // NIGHT
    // ======================================

    else if (
        cycle < 0.40
    ) {

        opacity = 1;

    }


    // ======================================
    // MOONSET
    // ======================================
    //
    // Quan trọng:
    //
    // Không fade từ 0.34 nữa.
    //
    // Moon giữ nguyên cho tới khi
    // đã xuống rất gần đồi.
    // ======================================

    else if (
        cycle < 0.465
    ) {

        let t =
            (
                cycle -
                0.40
            ) /
            (
                0.465 -
                0.40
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
         * Giữ Moon sáng lâu hơn.
         *
         * Chỉ fade mạnh ở đoạn cuối.
         */

        const fade =
            Math.pow(
                t,
                3.2
            );


        opacity =
            1 - fade;

    }


    // ======================================
    // Day
    // ======================================

    else {

        opacity = 0;

    }


    // ======================================
    // Apply
    // ======================================

    this.moon.layer.style.setProperty(
        "--aurora-moon-x",
        `${x}vw`
    );


    this.moon.layer.style.setProperty(
        "--aurora-moon-y",
        `${y}vh`
    );


    this.moon.element.style.setProperty(
        "--aurora-moon-opacity",
        opacity
    );

}

updateMoonAtmosphere(
    cycleProgress = 0
) {

    if (!this.moon?.atmosphere) return;


    const cycle =
        Math.max(
            0,
            Math.min(
                1,
                cycleProgress
            )
        );


    let opacity = 0;


    // ======================================
    // Moon Rise
    // ======================================

    if (
        cycle >= 0.91
    ) {

        let t =
            (
                cycle -
                0.91
            ) /
            (
                0.98 -
                0.91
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


        opacity =
            0.22 *
            t;

    }


    // ======================================
    // Night
    // ======================================

    else if (
        cycle < 0.37
    ) {

        opacity =
            0.22;

    }


    // ======================================
    // Approaching Dawn
    // ======================================

    else if (
        cycle < 0.44
    ) {

        let t =
            (
                cycle -
                0.37
            ) /
            (
                0.44 -
                0.37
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


        opacity =
            0.22 *
            (
                1 - t
            );

    }


    // ======================================
    // Moonset / Day
    // ======================================

    else {

        opacity = 0;

    }


    this.moon.atmosphere.style.setProperty(
        "--aurora-moon-atmosphere-opacity",
        opacity
    );

}

updateStarsTime(
    cycleProgress = 0
) {

    if (!this.stars) return;


    const stars =
        this.container.querySelectorAll(
            ".aurora-star"
        );


    if (!stars.length) return;


    const cycle =
        Math.max(
            0,
            Math.min(
                1,
                cycleProgress
            )
        );


    stars.forEach(
        (star) => {


            const dawnOffset =
                Number(
                    star.dataset
                        .dawnOffset || 0
                );


            const duskOffset =
                Number(
                    star.dataset
                        .duskOffset || 0
                );


            let opacity = 0;


            // ==================================
            // NIGHT
            // ==================================

            if (cycle < 0.34) {

                opacity = 1;

            }


            // ==================================
            // DAWN
            // Stars disappear individually
            // ==================================

            else if (cycle < 0.50) {

                const fadeStart =
                    0.34 +
                    dawnOffset;


                const fadeEnd =
                    fadeStart +
                    0.085;


                if (
                    cycle <= fadeStart
                ) {

                    opacity = 1;

                }

                else if (
                    cycle >= fadeEnd
                ) {

                    opacity = 0;

                }

                else {

                    let t =
                        (
                            cycle -
                            fadeStart
                        ) /
                        (
                            fadeEnd -
                            fadeStart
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


                    opacity =
                        1 - t;

                }

            }


            // ==================================
            // DAY
            // ==================================

            else if (cycle < 0.885) {

                opacity = 0;

            }


            // ==================================
            // EVENING
            // Stars return one by one
            // ==================================

            else if (cycle < 0.98) {

                const wakeStart =
                    0.885 +
                    duskOffset;


                const wakeEnd =
                    wakeStart +
                    0.036;


                if (
                    cycle <= wakeStart
                ) {

                    opacity = 0;

                }

                else if (
                    cycle >= wakeEnd
                ) {

                    opacity = 1;

                }

                else {

                    let t =
                        (
                            cycle -
                            wakeStart
                        ) /
                        (
                            wakeEnd -
                            wakeStart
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


                    opacity = t;

                }

            }


            // ==================================
            // NIGHT
            // ==================================

            else {

                opacity = 1;

            }


            opacity =
                Math.max(
                    0,
                    Math.min(
                        1,
                        opacity
                    )
                );


            star.style.setProperty(
                "--star-time-opacity",
                opacity
            );

        }
    );

}

updateCloudLighting(progress) {

    if (!this.container) return;

    let brightness = 1;
    let warmth = 0;
    let saturation = 1;


    // =====================================
    // NIGHT
    // =====================================

    if (progress < 0.40) {

        brightness = 1;
        warmth = 0;
        saturation = 1;

    }


    // =====================================
    // BLUE HOUR
    // 0.40 -> 0.58
    // =====================================

    else if (progress < 0.58) {

        const t =
            (progress - 0.40) /
            (0.58 - 0.40);

        brightness =
            1 + 0.05 * t;

        warmth =
            0.04 * t;

        saturation =
            1 + 0.05 * t;

    }


    // =====================================
    // SUNRISE
    // 0.58 -> 0.78
    // =====================================

    else if (progress < 0.78) {

        const t =
            (progress - 0.58) /
            (0.78 - 0.58);

        brightness =
            1.05 + 0.13 * t;

        warmth =
            0.04 + 0.18 * t;

        saturation =
            1.05 + 0.12 * t;

    }


    // =====================================
    // MORNING
    // Warmth fades back out
    // 0.78 -> 0.92
    // =====================================

    else if (progress < 0.92) {

        const t =
            (progress - 0.78) /
            (0.92 - 0.78);

        brightness =
            1.18 + 0.10 * t;

        warmth =
            0.22 * (1 - t);

        saturation =
            1.17 - 0.07 * t;

    }


    // =====================================
    // DAY
    // =====================================

    else {

        const t =
            (progress - 0.92) /
            (1 - 0.92);

        brightness =
            1.28 + 0.05 * t;

        warmth = 0;

        saturation =
            1.10 - 0.05 * t;

    }


    this.container.style.setProperty(
        "--aurora-cloud-brightness",
        brightness
    );

    this.container.style.setProperty(
        "--aurora-cloud-warmth",
        warmth
    );

    this.container.style.setProperty(
        "--aurora-cloud-saturation",
        saturation
    );

}

/**
 * ==========================================
 * Aurora 5.0
 * Full Cycle Sky Palette
 * Build 001
 * ==========================================
 */

getTimeColors(
    cycleProgress = 0
) {

    const cycle =
        Math.max(
            0,
            Math.min(
                1,
                cycleProgress
            )
        );


    /*
     * ======================================
     * FULL DAY / NIGHT COLOR TIMELINE
     * ======================================
     *
     * Màu Sunrise và Sunset hoàn toàn
     * khác nhau.
     */

    const timeline = [


        // ==================================
        // DEEP NIGHT
        // ==================================

        {
            time: 0.00,

            top:
                [5, 10, 35],

            bottom:
                [10, 20, 55],

            opacity: 0
        },


        // ==================================
        // LATE NIGHT
        // ==================================

        {
            time: 0.22,

            top:
                [14, 25, 62],

            bottom:
                [24, 40, 82],

            opacity: 0.08
        },


        // ==================================
        // BLUE HOUR
        // ==================================

        {
            time: 0.34,

            top:
                [29, 50, 103],

            bottom:
                [71, 87, 134],

            opacity: 0.19
        },


        // ==================================
        // PRE SUNRISE
        //
        // Tím xanh bắt đầu pha hồng.
        // ==================================

        {
            time: 0.40,

            top:
                [46, 66, 121],

            bottom:
                [128, 92, 129],

            opacity: 0.27
        },


        // ==================================
        // SUNRISE
        //
        // Hồng đào nhẹ.
        // ==================================

        {
            time: 0.44,

            top:
                [62, 84, 142],

            bottom:
                [205, 127, 128],

            opacity: 0.38
        },


        // ==================================
        // SUNRISE PEAK
        //
        // Vàng đào / kem.
        // ==================================

        {
            time: 0.50,

            top:
                [80, 110, 167],

            bottom:
                [244, 167, 126],

            opacity: 0.50
        },


        // ==================================
        // MORNING
        // ==================================

        {
            time: 0.56,

            top:
                [96, 145, 199],

            bottom:
                [246, 199, 158],

            opacity: 0.57
        },


        // ==================================
        // LATE MORNING
        // ==================================

        {
            time: 0.69,

            top:
                [105, 166, 219],

            bottom:
                [184, 214, 234],

            opacity: 0.61
        },


        // ==================================
        // DAY
        // ==================================

        {
            time: 0.78,

            top:
                [110, 179, 229],

            bottom:
                [194, 223, 239],

            opacity: 0.63
        },


        // ==================================
        // GOLDEN HOUR
        //
        // Ánh sáng bắt đầu ấm lại.
        // ==================================

        {
            time: 0.83,

            top:
                [92, 146, 201],

            bottom:
                [237, 183, 132],

            opacity: 0.59
        },


        // ==================================
        // SUNSET
        //
        // Cam hồng rõ hơn Sunrise.
        // ==================================

        {
            time: 0.88,

            top:
                [66, 96, 159],

            bottom:
                [241, 137, 108],

            opacity: 0.55
        },


        // ==================================
        // SUNSET PEAK
        //
        // Hồng đỏ / tím.
        // ==================================

        {
            time: 0.915,

            top:
                [54, 67, 128],

            bottom:
                [221, 102, 110],

            opacity: 0.50
        },


        // ==================================
        // DUSK
        // ==================================

        {
            time: 0.95,

            top:
                [34, 45, 94],

            bottom:
                [104, 67, 108],

            opacity: 0.34
        },


        // ==================================
        // NIGHT RETURN
        // ==================================

        {
            time: 1.00,

            top:
                [5, 10, 35],

            bottom:
                [10, 20, 55],

            opacity: 0
        }

    ];


    // ======================================
    // Find Current Segment
    // ======================================

    let start =
        timeline[0];

    let end =
        timeline[
            timeline.length - 1
        ];


    for (
        let i = 0;
        i <
        timeline.length - 1;
        i++
    ) {

        if (
            cycle >=
                timeline[i].time &&
            cycle <=
                timeline[i + 1].time
        ) {

            start =
                timeline[i];

            end =
                timeline[i + 1];

            break;

        }

    }


    // ======================================
    // Local Progress
    // ======================================

    const range =
        end.time -
        start.time;


    let t =
        range === 0
            ? 0
            :
            (
                cycle -
                start.time
            ) /
            range;


    t =
        Math.max(
            0,
            Math.min(
                1,
                t
            )
        );


    /*
     * Smoothstep.
     *
     * Màu trời không đổi theo
     * đường thẳng cứng.
     */

    t =
        t *
        t *
        (
            3 -
            2 * t
        );


    // ======================================
    // Interpolate Colors
    // ======================================

    const top =
        this.interpolateColor(
            start.top,
            end.top,
            t
        );


    const bottom =
        this.interpolateColor(
            start.bottom,
            end.bottom,
            t
        );


    const opacity =
        start.opacity +
        (
            end.opacity -
            start.opacity
        ) *
        t;


    return {

        top,

        bottom,

        opacity

    };

}

interpolateColor(
    start,
    end,
    progress
) {

    const r = Math.round(
        start[0] +
        (
            end[0] -
            start[0]
        ) *
        progress
    );

    const g = Math.round(
        start[1] +
        (
            end[1] -
            start[1]
        ) *
        progress
    );

    const b = Math.round(
        start[2] +
        (
            end[2] -
            start[2]
        ) *
        progress
    );

    return `rgb(${r}, ${g}, ${b})`;

}

destroy() {

    this.running = false;

    this.timeEngine?.destroy();

    this.timeEngine = null;

    this.timers.forEach(timer => clearTimeout(timer));

    this.timers.length = 0;

    this.sun?.destroy();
    this.moon?.destroy();
    this.stars?.destroy();
    this.milkyWay?.destroy();
    this.clouds?.destroy();
    this.shootingStars?.destroy();
    this.firefly?.destroy();
    this.lunaMoth?.destroy();
    this.treeWind?.destroy();
    this.bird?.destroy();
    this.leaf?.destroy();
    this.grass?.destroy();
    this.flower?.destroy();
    this.butterfly?.destroy();
    this.cat?.destroy();
    this.ground?.destroy();
    this.dayLight?.destroy();
    this.nightAtmosphere?.destroy();
    this.hiddenMoment?.destroy();

    this.moon = null;
    this.stars = null;
    this.milkyWay = null;
    this.clouds = null;
    this.shootingStars = null;
    this.firefly = null;
    this.lunaMoth = null;
    this.treeWind = null;
    this.bird = null;
    this.leaf = null;
    this.grass = null;
    this.flower = null;
    this.butterfly = null;
    this.cat = null;
    this.ground = null;
    this.dayLight = null;
    this.nightAtmosphere = null;
    this.hiddenMoment = null;
    this.lastFirefly = null;

    if (this.dust) {

        this.dust.destroy();
        this.dust = null;

    }

    this.treeLayer?.remove();
    this.treeLayer = null;

}

createDust() {

    this.dust = new DustManager(this.container);

    this.dust.init();

}

createTree() {

    /*
     * Aurora 5.0 image tree.
     * TreeWindManager now owns the complete tree DOM.
     * Do not create the legacy #tree / tree-left.webp layer here.
     */

    this.treeWind?.destroy();

    this.treeWind =
        new TreeWindManager(
            this.container
        );

    this.treeWind.init();

    /* legacy compatibility */
    this.treeLayer = null;

}

}