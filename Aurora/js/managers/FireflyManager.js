/**
 * ==========================================
 * Aurora Engine
 * Firefly Manager
 * ------------------------------------------
 * Manages all fireflies.
 * Build 003.2 Stable
 * ==========================================
 */

class FireflyManager {

    constructor(container) {

        this.container = container;

        this.running = false;

        this.fireflies = [];

        this.animationId = null;

        this.serenityRunning = false;

        this.serenityCallback = null;

    }

    init() {

        if (this.running) return;

        this.running = true;

        for (let i = 0; i < 20; i++) {

            this.spawn();

        }

    }

    spawn() {

        const firefly = new Firefly(this.container);

        firefly.create();

        firefly.start();

        this.fireflies.push(firefly);

    }

    startSerenity(onComplete = null) {

        if (this.serenityRunning) return;

        this.serenityRunning = true;

        this.serenityCallback = onComplete;

        console.log("✨ Fireflies gathering...");

        const centerX = this.container.clientWidth * 0.5;
        const centerY = this.container.clientHeight * 0.50;

        const radius = 30;

        const total = this.fireflies.length;

        this.fireflies.forEach((firefly, index) => {

            const angle = (Math.PI * 2 / total) * index;

            const targetX =
                centerX + Math.cos(angle) * radius;

            const targetY =
                centerY + Math.sin(angle) * radius;

            setTimeout(() => {

                firefly.startGather(targetX, targetY);

            }, index * 120);

        });

        // Chờ con cuối cùng bắt đầu bay rồi mới kiểm tra
        const lastDelay = (total - 1) * 120;

        setTimeout(() => {

            this.checkGatherComplete();

        }, lastDelay + 100);

    }

    checkGatherComplete() {

        if (!this.serenityRunning) return;

        const complete =
            this.fireflies.every(f => f.isGathered());

        if (complete) {

            console.log("✨ Gather complete");

            if (this.serenityCallback) {

                this.serenityCallback();

            }

            return;

        }

        this.animationId =
            requestAnimationFrame(() => {

                this.checkGatherComplete();

            });

    }

    startScatter() {

        console.log("✨ Fireflies scattering...");

        cancelAnimationFrame(this.animationId);

        this.animationId = null;

        this.fireflies.forEach((firefly, index) => {

    setTimeout(() => {

        firefly.startScatter();

    }, index * 50);

});

        this.serenityRunning = false;

        this.serenityCallback = null;

    }

    destroy() {

        this.running = false;

        cancelAnimationFrame(this.animationId);

        this.animationId = null;

        this.fireflies.forEach(f => f.destroy());

        this.fireflies.length = 0;

    }

}