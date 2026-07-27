/**
 * ==========================================
 * Aurora 4.0
 * Engine
 * ------------------------------------------
 * Điều phối toàn bộ Aurora.
 * ==========================================
 */

class Engine {

    constructor() {

        this.scene = null;
        this.running = false;

    }

    start() {

        if (this.running) {
            return;
        }

        this.running = true;

        this.scene = new SceneManager();

        this.scene.start();

        console.log("🚀 Engine Started");

    }

    stop() {

        this.running = false;

        console.log("🛑 Engine Stopped");

    }

}