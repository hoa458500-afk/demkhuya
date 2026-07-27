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
    this.sky = null;
    this.wind = null;

    this.running = false;

}

    start() {

    if (this.running) {
        return;
    }

    this.running = true;

    this.scene = new SceneManager();

    this.sky = new Sky(
        document.getElementById("sky-scene")
    );

    this.sky.init();

    this.wind = new WindManager();
    this.wind.init();

    this.scene.start();

    console.log("🚀 Engine Started");

}

    stop() {

    if (this.wind) {

        this.wind.destroy();
        this.wind = null;

    }

    this.running = false;

    console.log("🛑 Engine Stopped");

}

}