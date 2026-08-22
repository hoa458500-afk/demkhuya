/**
 * ==========================================
 * Aurora Engine
 * Message Manager
 * ------------------------------------------
 * Intro message disabled.
 * Compatibility Build
 * ==========================================
 */

class MessageManager {

    constructor(container) {

        this.container = container;

        this.running = false;

    }


    // ==========================================
    // Init
    // ==========================================

    init() {

        this.running = true;

        this.removeOldMessage();

    }


    // ==========================================
    // Start
    // ==========================================

    start() {

        this.running = true;

        this.removeOldMessage();

    }


    // ==========================================
    // Show
    // ==========================================

    show(...args) {

        /*
         * Không còn hiện chữ.
         * Không còn chờ animation.
         */

        this.removeOldMessage();


        /*
         * Nếu code cũ truyền callback:
         *
         * messageManager.show(() => ...)
         *
         * thì chạy callback ngay.
         */

        const callback =
            args.find(
                item =>
                    typeof item === "function"
            );


        if (callback) {

            requestAnimationFrame(
                () => callback()
            );

        }


        /*
         * Nếu code cũ dùng:
         *
         * await messageManager.show()
         *
         * cũng tiếp tục ngay.
         */

        return Promise.resolve();

    }


    // ==========================================
    // Hide
    // ==========================================

    hide() {

        this.removeOldMessage();

        return Promise.resolve();

    }


    // ==========================================
    // Remove Old DOM
    // ==========================================

    removeOldMessage() {

        const selectors = [

            ".message",

            ".message-layer",

            ".message-container",

            ".aurora-message",

            ".intro-message",

            "#message",

            "#message-layer",

            "#aurora-message"

        ];


        selectors.forEach(
            selector => {

                document
                    .querySelectorAll(
                        selector
                    )
                    .forEach(
                        element =>
                            element.remove()
                    );

            }
        );

    }


    // ==========================================
    // Destroy
    // ==========================================

    destroy() {

        this.running = false;

        this.removeOldMessage();

    }

}