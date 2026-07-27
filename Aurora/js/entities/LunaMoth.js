class LunaMoth {

    constructor(container, onDestroy = null) {

    this.container = container;

    this.onDestroy = onDestroy;

    this.moth = null;

    this.debug = true;

    // Timers
    this.spawnTimer = null;
    this.flapTimer = null;
    this.animationId = null;

    // Position
    this.x = -60;
    this.y = 0;
    this.baseY = 0;

    // Motion
this.size = 34;
this.speed = 0.9;
this.waveHeight = 12;
this.waveSpeed = 0.03;
this.time = 0;

// Rotation
this.angle = 0;
this.maxAngle = 8;

}

create() {

    this.moth = document.createElement("img");

    this.moth.className = "luna-moth";

    this.moth.src = "assets/moth/luna-moth-open.webp";

    this.moth.alt = "Luna Moth";

    this.size = 28 + Math.random() * 10;

    this.moth.style.width = `${this.size}px`;

    this.container.appendChild(this.moth);

    // Spawn ngoài mép trái
    this.x = -60;

    this.speed =
    1.2 - (this.size - 28) * 0.03;

    this.waveHeight =
    10 + Math.random() * 8;

    this.maxAngle =
    6 + Math.random() * 6;

    // Độ cao gốc
    this.baseY =
    this.container.clientHeight *
    (0.25 + Math.random() * 0.25);

    this.y = this.baseY;

    this.angle = 0;

    this.time = 0;

    this.render();

    this.show();

}

update() {

    if (!this.moth) return;

    // Thời gian
    this.time += this.waveSpeed;

    // Bay sang phải
    this.x += this.speed;

    // Bay lượn
    const wave1 =
    Math.sin(this.time) * this.waveHeight;

const wave2 =
    Math.sin(this.time * 0.45) * 5;

this.y =
    this.baseY +
    wave1 +
    wave2;

    // Nghiêng theo quỹ đạo
    const tilt =
Math.cos(this.time) *
this.maxAngle;

this.angle = tilt;

this.angle = tilt;

    // Vẽ
    this.render();

    // Ra khỏi màn hình
    if (this.x >
        this.container.clientWidth + 80) {

        this.destroy();

        return;

    }

    this.animationId =
        requestAnimationFrame(() => this.update());

}

render() {

    if (!this.moth) return;

    this.moth.style.transform =
        `translate3d(${this.x}px, ${this.y}px, 0)
         rotate(${this.angle}deg)`;

}

destroy() {

    clearTimeout(this.spawnTimer);
    clearInterval(this.flapTimer);
    cancelAnimationFrame(this.animationId);

    this.spawnTimer = null;
    this.flapTimer = null;
    this.animationId = null;

    if (this.moth) {

        this.moth.remove();

        this.moth = null;

    }

    this.time = 0;
    this.angle = 0;

    if (this.onDestroy) {

    this.onDestroy(this);

}

}

show() {

    if (!this.moth) return;

    this.moth.style.opacity = "1";

    this.startFlapping();

    this.startFlying();

}

startFlapping() {

    this.flapTimer = setInterval(() => {

        if (!this.moth) return;

        const open = this.moth.src.includes("open");

        this.moth.src = open
            ? "assets/moth/luna-moth-close.webp"
            : "assets/moth/luna-moth-open.webp";

    }, 180 + Math.random() * 120);

}

startFlying() {

    cancelAnimationFrame(this.animationId);

    this.animationId =
        requestAnimationFrame(() => this.update());

}

}