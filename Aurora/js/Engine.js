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
        this.audio = null;

        this.hiddenMoment = null;

        this.message = null;

        this.running = false;

    }

    start() {

    if (this.running) return;

    const skyContainer = document.getElementById("sky-scene");

    if (!skyContainer) {

        console.error("❌ Sky container not found.");
        return;

    }

    this.running = true;

    this.scene = new SceneManager();

    this.sky = new Sky(skyContainer);
    this.sky.init();

    this.message = new MessageManager(skyContainer);

    window.auroraMessage = this.message;

    this.wind = new WindManager();
    this.wind.init();

    this.audio = new AudioManager();
    this.audio.start();

    this.hiddenMoment =
    new HiddenMomentManager(
        this.sky,
        this.message
    );
    this.hiddenMoment.start();

    this.scene.start();

    console.log("🚀 Engine Started");

}

    stop() {

    if (!this.running) return;

    this.scene?.destroy();
    this.scene = null;

    this.sky?.destroy();
    this.sky = null;

    this.wind?.destroy();
    this.wind = null;

    this.audio?.destroy();
    this.audio = null;

    this.hiddenMoment?.destroy();
    this.hiddenMoment = null;

    this.running = false;

    console.log("🛑 Engine Stopped");

}

}