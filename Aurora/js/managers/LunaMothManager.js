/**
 * ==========================================
 * Aurora Engine
 * Luna Moth Manager
 * ------------------------------------------
 * Handles the Luna Moth.
 * Build 001
 * ==========================================
 */

class LunaMothManager {

    constructor(container) {

        this.container = container;

        this.moth = null;

        this.debug = true;

        this.spawnTimer = null;

        this.step = 0;

        this.flapTimer = null;

        this.x = -40;
        this.y = 35;
        this.angle = 0;

        this.speed = 0.8;

        this.waveHeight = 12;

        this.time = 0;

        this.animationId = null;

    }

    init() {

    setTimeout(() => {

        this.create();

        this.show();

    }, 1000);

}

scheduleSpawn() {

    const delay = this.debug ? 1000 : 60000;

    this.spawnTimer = setTimeout(() => {

        this.create();

        this.show();

    }, delay);

}

    create() {

    this.moth = document.createElement("img");

    this.moth.id = "luna-moth";

    this.moth.src = "assets/moth/luna-moth-open.webp";

    this.moth.alt = "Luna Moth";

    this.container.appendChild(this.moth);

this.x = -40;
this.y = 35;

this.render();

this.moth.addEventListener(
    "transitionend",
    this.onTransitionEnd.bind(this)
);

}

   show() {

    if (!this.moth) return;

    this.moth.style.opacity = "1";

    this.startFlapping();

    this.step = 1;

    this.moveToP1();

}

startFlapping() {

    this.flapTimer = setInterval(() => {

        if (!this.moth) return;

        const open =
            this.moth.src.includes("open");

        this.moth.src = open
            ? "assets/moth/luna-moth-close.webp"
            : "assets/moth/luna-moth-open.webp";

    }, 120);

}

moveToP1() {

    const w = this.container.clientWidth;

    this.setPosition(w * 0.25, 30);

}

moveToP2() {

    const w = this.container.clientWidth;

    this.setPosition(w * 0.55, 25);

}

moveToP3() {

    const w = this.container.clientWidth;

    this.setPosition(w * 0.90, 35);

}

exit() {

    const w = this.container.clientWidth;

    this.setPosition(w + 100, 25);

}

setPosition(x, y) {

    this.x = x;
    this.y = y;

    this.moth.style.transform =
        `translate(${x}px, ${y}vh)`;

}

render() {

    if (!this.moth) return;

    this.moth.style.transform =
        `translate(${this.x}px, ${this.y}vh)
         rotate(${this.angle}deg)`;

}

update() {

    this.render();

}

    destroy() {

        clearTimeout(this.spawnTimer);

        clearInterval(this.flapTimer);

    if (!this.moth) return;

    this.moth.remove();

    this.moth = null;

    }

    onTransitionEnd(e) {

    if (e.propertyName !== "transform") return;

    switch (this.step) {

        case 1:

            this.step = 2;

            this.moveToP2();

            break;

        case 2:

            this.step = 3;

            this.moveToP3();

            break;

        case 3:

    this.step = 4;

    this.exit();

    break;

    }

}

update() {

    // Commit 1:
    // Chưa làm gì ngoài render

    this.render();

}

}