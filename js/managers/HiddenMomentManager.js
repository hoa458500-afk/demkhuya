/**
 * ==========================================
 * Aurora Engine
 * Hidden Moment Manager
 * ------------------------------------------
 * Disabled
 *
 * Giữ class để tương thích với
 * Engine / Sky hiện tại.
 * ==========================================
 */

class HiddenMomentManager {

    constructor(container) {

        this.container = container;

        this.running = false;

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        this.running = true;

    }


    // ==========================================
    // Start
    // ==========================================

    start() {

        this.running = true;

    }


    // ==========================================
    // Phase
    // ==========================================

    setPhase(phase) {

        // Disabled

    }


    // ==========================================
    // Time Progress
    // ==========================================

    setTimeProgress(
        progress = 0,
        phase = null,
        cycleProgress = 0
    ) {

        // Disabled

    }


    // ==========================================
    // Reset
    // ==========================================

    reset() {

        // Disabled

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running = false;

    }

}