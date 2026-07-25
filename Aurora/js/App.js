/**
 * ==========================================
 * Aurora 4.0
 * App
 * Build 001
 * ==========================================
 */

class App {

    constructor() {

        this.giftBox = new GiftBox();

    }

    start() {

        console.clear();

        console.log(
            `%c${CONFIG.APP_NAME} - ${CONFIG.VERSION}`,
            "color:#FFD66B;font-size:16px;font-weight:bold;"
        );

        this.giftBox.init();

        console.log("✅ Aurora Started");

    }

}

window.addEventListener("DOMContentLoaded", () => {

    const app = new App();

    app.start();

});