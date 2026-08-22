/**
 * ==========================================
 * Aurora 5.0
 * Cat Manager
 * ------------------------------------------
 * Cat Disabled
 *
 * Compatibility Build
 * ==========================================
 */

class CatManager {

    constructor(container) {

        this.container =
            container;

        this.running =
            false;

    }


    init() {

        this.running =
            true;

        this.removeExisting();

    }


    start() {

        this.running =
            true;

        this.removeExisting();

    }


    removeExisting() {

        const selectors = [

            ".aurora-cat",
            ".cat",
            "#aurora-cat",
            "#cat-layer",
            ".cat-layer"

        ];


        selectors.forEach(
            selector => {

                document
                    .querySelectorAll(selector)
                    .forEach(
                        element =>
                            element.remove()
                    );

            }
        );

    }


    setPhase(phase) {

        // Cat disabled

    }


    setTimeProgress(
        progress = 0,
        phase = null,
        cycleProgress = 0
    ) {

        // Cat disabled

    }


    destroy() {

        this.running =
            false;

        this.removeExisting();

    }

}