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

        console.log("✅ Aurora Started");

        this.scene = new SceneManager();

    }

}

window.addEventListener("DOMContentLoaded", () => {

    new App().start();

});