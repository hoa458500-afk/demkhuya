/**
 * ==========================================
 * Aurora Engine
 * Grass Manager
 * ------------------------------------------
 * Grass Disabled
 *
 * Giữ class để Sky.js không bị lỗi.
 * ==========================================
 */

class GrassManager {

    constructor(container) {

        this.container =
            container;

        this.running =
            false;

    }


    init() {

        this.running =
            true;


        /*
         * Xóa meadow canvas cũ nếu còn.
         */

        document
            .querySelectorAll(
                "#grass-layer, .meadow-canvas"
            )
            .forEach(
                element =>
                    element.remove()
            );

    }


    start() {

        this.init();

    }


    setPhase(phase) {

        // Grass disabled

    }


    setTimeProgress(
        progress = 0,
        phase = null,
        cycleProgress = 0
    ) {

        // Grass disabled

    }


    destroy() {

        this.running =
            false;


        document
            .querySelectorAll(
                "#grass-layer, .meadow-canvas"
            )
            .forEach(
                element =>
                    element.remove()
            );

    }

}