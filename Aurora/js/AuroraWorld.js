/**
 * ==========================================
 * Aurora 4.0
 * Aurora World
 * ------------------------------------------
 * Quản lý toàn bộ thế giới Aurora.
 * ==========================================
 */

class AuroraWorld {

    constructor() {

        this.sky = null;

    }

    start() {

        this.sky = new Sky(
            document.getElementById("sky-scene")
        );

        this.sky.init();

        console.log("🌙 Aurora World Started");

    }

}