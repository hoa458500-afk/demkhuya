/**
 * ==========================================
 * Aurora 4.0
 * App
 * ==========================================
 */

class App {

    constructor() {

        this.giftBox = null;

    }

    start() {

        console.clear();

        console.log(
            `%c${CONFIG.APP_NAME} - ${CONFIG.VERSION}`,
            "color:#FFD66B;font-size:16px;font-weight:bold;"
        );

        this.giftBox = new GiftBox();

        console.log("✅ Aurora Started");

    }

}

window.addEventListener("DOMContentLoaded", () => {

    new App().start();

});