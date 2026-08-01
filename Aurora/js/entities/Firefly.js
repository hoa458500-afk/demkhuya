/**
 * ==========================================
 * Aurora Engine
 * Firefly Entity
 * ------------------------------------------
 * Represents a single firefly.
 * Build 001
 * ==========================================
 */

class Firefly {

    constructor(container) {

        this.container = container;

        this.firefly = null;

        this.animationId = null;

        this.mode = "NORMAL";

        this.targetX = 0;
        this.targetY = 0;

        this.gatherComplete = false;

        this.scatterSpeed = 0.020 + Math.random() * 0.010;

        this.gatherSpeed =
    0.006 + Math.random() * 0.006;

        // Position
this.x = 0;
this.y = 0;

this.baseX = 0;
this.baseY = 0;

// Motion
this.time =
    Math.random() * Math.PI * 2;
this.waveSpeed =
    0.015 + Math.random() * 0.015;

this.waveWidth =
    8 + Math.random() * 10;

this.waveHeight =
    6 + Math.random() * 8;

this.glowTime = Math.random() * Math.PI * 2;

this.glowSpeed = 0.04 + Math.random() * 0.03;

    }

    create() {

    this.firefly = document.createElement("div");

    this.firefly.className = "firefly";

    this.container.appendChild(this.firefly);

   this.baseX =
    this.container.clientWidth *
    (0.15 + Math.random() * 0.70);

this.baseY =
    this.container.clientHeight *
    (0.55 + Math.random() * 0.35);

this.x = this.baseX;
this.y = this.baseY;

this.render();

}

start() {

    cancelAnimationFrame(this.animationId);

    this.update();

}

    update() {

    if (!this.firefly) return;

    switch (this.mode) {

    case "GATHER":
        this.updateGather();
        break;

    case "SCATTER":
        this.updateScatter();
        break;

    default:
        this.updateNormal();
        break;

}

    this.render();

    this.animationId =
        requestAnimationFrame(() => this.update());

}

updateNormal() {

    this.time += this.waveSpeed;

    this.glowTime += this.glowSpeed;

    // Drift rất chậm
    this.baseX +=
        Math.sin(this.time * 0.03) * 0.08;

    this.baseY +=
        Math.cos(this.time * 0.02) * 0.05;

    // Giới hạn trong màn hình
    this.baseX = Math.max(
        20,
        Math.min(
            this.baseX,
            this.container.clientWidth - 20
        )
    );

    this.baseY = Math.max(
        this.container.clientHeight * 0.5,
        Math.min(
            this.baseY,
            this.container.clientHeight - 20
        )
    );

    const glow =
        0.30 +
        (Math.sin(this.glowTime) + 1) * 0.35;

    this.firefly.style.opacity = glow;

    this.x =
        this.baseX +
        Math.sin(this.time) * this.waveWidth;

    this.y =
        this.baseY +
        Math.cos(this.time * 0.8) * this.waveHeight;

}

    render() {

    if (!this.firefly) return;

    this.firefly.style.transform =
    `translate3d(${this.x}px, ${this.y}px, 0)`;

}

startGather(x, y) {

    this.mode = "GATHER";

    this.targetX = x;
    this.targetY = y;

}

startScatter() {

    this.mode = "SCATTER";

    this.targetX =
        this.container.clientWidth *
        (0.15 + Math.random() * 0.70);

    this.targetY =
        this.container.clientHeight *
        (0.55 + Math.random() * 0.35);

}

isGathered() {

    if (this.mode !== "GATHER") return false;

    const dx = this.targetX - this.baseX;
    const dy = this.targetY - this.baseY;

    return Math.hypot(dx, dy) < 4;

}

    destroy() {

    cancelAnimationFrame(this.animationId);

    this.animationId = null;

    if (this.firefly) {

        this.firefly.remove();
        this.firefly = null;

    }

}

updateGather() {

    const dx = this.targetX - this.baseX;
    const dy = this.targetY - this.baseY;

    let speed = this.gatherSpeed;

    this.baseX += dx * speed;
    this.baseY += dy * speed;

    this.time += this.waveSpeed;
    this.glowTime += this.glowSpeed;

    const glow =
        0.45 +
        (Math.sin(this.glowTime) + 1) * 0.30;

    this.firefly.style.opacity = glow;

    const sway = 0.5;

    this.x =
        this.baseX +
        Math.sin(this.time) * sway;

    this.y =
        this.baseY +
        Math.cos(this.time * 0.8) * sway;

}

updateScatter() {

    const dx = this.targetX - this.baseX;
    const dy = this.targetY - this.baseY;

    const distance = Math.hypot(dx, dy);

    let speed = this.scatterSpeed;

    // Chậm dần khi gần tới
    if (distance < 120) speed *= 0.7;
    if (distance < 60) speed *= 0.5;
    if (distance < 20) speed *= 0.35;

    this.baseX += dx * speed;
    this.baseY += dy * speed;

    this.time += this.waveSpeed;
    this.glowTime += this.glowSpeed;

    const glow =
        0.30 +
        (Math.sin(this.glowTime) + 1) * 0.35;

    this.firefly.style.opacity = glow;

    this.x =
        this.baseX +
        Math.sin(this.time) * this.waveWidth;

    this.y =
        this.baseY +
        Math.cos(this.time * 0.8) * this.waveHeight;

    // Đã tới nơi thì quay về NORMAL
    if (distance < 4) {

        this.mode = "NORMAL";

    }

}

}