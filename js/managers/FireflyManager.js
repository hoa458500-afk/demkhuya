/**
 * ==========================================
 * Aurora 5.0
 * Firefly Manager
 * Build 011
 * ------------------------------------------
 * Natural Fireflies Only
 *
 * - Fireflies fly naturally
 * - Day / night fade remains
 * - Serenity gathering disabled
 * - No circle formation
 * - No gathering animation
 * ==========================================
 */

class FireflyManager {

    constructor(container) {

        this.container =
            container;


        this.running =
            false;


        this.fireflies =
            [];


        this.fireflyElements =
            [];


        this.animationId =
            null;


        /*
         * Giữ hai biến này để tương thích
         * với code cũ.
         */

        this.serenityRunning =
            false;


        this.serenityCallback =
            null;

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
        // Natural Fireflies
        // ======================================

        for (
            let i = 0;
            i < 20;
            i++
        ) {

            this.spawn();

        }


        // ======================================
        // Prepare Time Fade
        // ======================================

        this.prepareTimeFade();

    }


    // ==========================================
    // Start
    // ==========================================

    /*
     * Compatibility nếu nơi khác
     * gọi fireflies.start()
     */

    start() {

        if (!this.running) {

            this.init();

        }

    }


    // ==========================================
    // Spawn
    // ==========================================

    spawn() {

        if (!this.running) return;

        if (!this.container) return;


        const firefly =
            new Firefly(
                this.container
            );


        firefly.create();

        firefly.start();


        this.fireflies.push(
            firefly
        );

    }


    // ==========================================
    // Prepare Time Fade
    // ==========================================

    prepareTimeFade() {

        if (!this.container) return;


        this.fireflyElements =
            Array.from(
                this.container
                    .querySelectorAll(
                        ".firefly"
                    )
            );


        this.fireflyElements.forEach(
            element => {

                // ==================================
                // Dawn Offset
                // ==================================

                element.dataset.dawnOffset =
                    (
                        Math.random() *
                        0.045
                    ).toFixed(4);


                // ==================================
                // Dusk Offset
                // ==================================

                element.dataset.duskOffset =
                    (
                        Math.random() *
                        0.045
                    ).toFixed(4);


                // ==================================
                // Initial Opacity
                // ==================================

                element.style.setProperty(
                    "--aurora-firefly-time-opacity",
                    "1"
                );

            }
        );

    }


    // ==========================================
    // Full Day / Night Transition
    // ==========================================

    setTimeProgress(
        progress = 0,
        phase = "NIGHT",
        cycleProgress = 0
    ) {

        if (!this.running) return;


        if (
            !this.fireflyElements.length
        ) {

            this.prepareTimeFade();

        }


        this.fireflyElements.forEach(
            element => {

                // ==================================
                // Offsets
                // ==================================

                const dawnOffset =
                    Number(
                        element
                            .dataset
                            .dawnOffset ||
                        0
                    );


                const duskOffset =
                    Number(
                        element
                            .dataset
                            .duskOffset ||
                        0
                    );


                let opacity =
                    0;


                // ==================================
                // NIGHT
                // ==================================
                //
                // Đầu chu kỳ:
                // đom đóm hoạt động bình thường.
                // ==================================

                if (
                    cycleProgress <
                    0.34
                ) {

                    opacity =
                        1;

                }


                // ==================================
                // DAWN FADE OUT
                // ==================================

                else if (
                    cycleProgress <
                    0.50
                ) {

                    const fadeStart =
                        0.34 +
                        dawnOffset;


                    const fadeEnd =
                        fadeStart +
                        0.09;


                    if (
                        cycleProgress <=
                        fadeStart
                    ) {

                        opacity =
                            1;

                    }

                    else if (
                        cycleProgress >=
                        fadeEnd
                    ) {

                        opacity =
                            0;

                    }

                    else {

                        let t =
                            (
                                cycleProgress -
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


                        /*
                         * Smoothstep
                         */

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
                //
                // Sunrise -> Day -> Sunset
                // đom đóm ẩn hoàn toàn.
                // ==================================

                else if (
                    cycleProgress <
                    0.88
                ) {

                    opacity =
                        0;

                }


                // ==================================
                // DUSK WAKE UP
                // ==================================
                //
                // Từng con thức dậy lệch nhau
                // một chút để tự nhiên hơn.
                // ==================================

                else if (
                    cycleProgress <
                    0.97
                ) {

                    const wakeStart =
                        0.88 +
                        duskOffset;


                    const wakeEnd =
                        wakeStart +
                        0.032;


                    if (
                        cycleProgress <=
                        wakeStart
                    ) {

                        opacity =
                            0;

                    }

                    else if (
                        cycleProgress >=
                        wakeEnd
                    ) {

                        opacity =
                            1;

                    }

                    else {

                        let t =
                            (
                                cycleProgress -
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


                        opacity =
                            t *
                            t *
                            (
                                3 -
                                2 * t
                            );

                    }

                }


                // ==================================
                // DEEP NIGHT
                // ==================================

                else {

                    opacity =
                        1;

                }


                // ==================================
                // Clamp
                // ==================================

                opacity =
                    Math.max(
                        0,
                        Math.min(
                            1,
                            opacity
                        )
                    );


                // ==================================
                // Apply
                // ==================================

                element.style.setProperty(
                    "--aurora-firefly-time-opacity",
                    opacity
                );

            }
        );

    }


    // ==========================================
    // Phase Compatibility
    // ==========================================

    setPhase(phase) {

        /*
         * Không cần xử lý tụ đom đóm nữa.
         *
         * Method vẫn giữ để Sky.js
         * có gọi cũng không bị lỗi.
         */

    }


    // ==========================================
    // Serenity
    // DISABLED
    // ==========================================

    startSerenity(
        onComplete = null
    ) {

        /*
         * Build cũ:
         *
         * - lấy centerX / centerY
         * - tạo vòng tròn radius 30
         * - gọi firefly.startGather()
         * - đợi tất cả tụ lại
         * - chạy callback
         *
         * Build mới:
         *
         * KHÔNG làm gì với đom đóm.
         *
         * Chúng tiếp tục bay tự nhiên.
         */


        this.serenityRunning =
            false;


        this.serenityCallback =
            null;


        /*
         * RẤT QUAN TRỌNG:
         *
         * Nếu GiftBox.js / SceneManager
         * đang chờ callback này thì
         * phải cho luồng tiếp tục ngay.
         */

        if (
            typeof onComplete ===
            "function"
        ) {

            requestAnimationFrame(
                () => {

                    onComplete();

                }
            );

        }

    }


    // ==========================================
    // Serenity Check
    // DISABLED
    // ==========================================

    checkGatherComplete() {

        /*
         * Không còn gathering.
         */

        return;

    }


    // ==========================================
    // Serenity Scatter
    // DISABLED
    // ==========================================

    startScatter() {

        /*
         * Không còn tụ lại nên cũng
         * không cần tản ra.
         *
         * Đom đóm vẫn đang bay tự nhiên.
         */

        this.serenityRunning =
            false;


        this.serenityCallback =
            null;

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


        this.fireflies.forEach(
            firefly => {

                firefly.destroy();

            }
        );


        this.fireflies.length =
            0;


        this.fireflyElements.length =
            0;


        this.serenityRunning =
            false;


        this.serenityCallback =
            null;

    }

}