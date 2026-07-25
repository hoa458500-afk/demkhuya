/**
 * ==========================================
 * Aurora 4.0
 * Gift Box
 * Build 001
 * ==========================================
 */

class GiftBox {

    constructor() {

        this.element = document.getElementById("gift-box");

        this.isOpened = false;

    }

    init() {

        if (!this.element) {

            console.error("GiftBox not found.");

            return;

        }

        this.bindEvents();

        console.log("🎁 GiftBox Ready");

    }

    bindEvents() {

        this.element.addEventListener("click", () => {

            this.handleClick();

        });

    }

    handleClick() {

        if (!CONFIG.GIFT.CLICKABLE) {

            return;

        }

        if (this.isOpened) {

            return;

        }

        this.open();

    }

    open() {

        this.isOpened = true;

        console.log("🎁 Opening Gift...");

        /*
         * Build002
         *
         * - Open Lid
         * - Light
         * - Particles
         * - Message
         */

    }

}