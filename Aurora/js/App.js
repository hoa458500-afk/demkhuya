/**
 * ==========================================
 * Aurora 4.0
 * App
 * ==========================================
 */

class App {

    constructor() {

    this.giftBox = null;
    this.sky = null;
    this.scene = null;

}

    start() {

    console.clear();

    console.log(
        `%c${CONFIG.APP_NAME} - ${CONFIG.VERSION}`,
        "color:#FFD66B;font-size:16px;font-weight:bold;"
    );

    this.giftBox = new GiftBox();

    this.sky = new Sky(
        document.getElementById("sky-scene")
    );

    this.sky.init();

    this.scene = new SceneManager();

    // Kết nối GiftBox với SceneManager
    this.giftBox.onOpened = () => {

        this.scene.showSky();

    };

    console.log("✅ Aurora Started");

}

}

window.addEventListener("DOMContentLoaded", () => {

    new App().start();

});