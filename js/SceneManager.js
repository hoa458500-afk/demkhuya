/**
 * ==========================================
 * Aurora 4.0
 * Scene Manager
 * Build 004
 * ==========================================
 */

class SceneManager {

    constructor() {

        this.intro = document.getElementById("intro-scene");
        this.sky = document.getElementById("sky-scene");

        this.running = false;
        this.timers = [];

    }

    start() {

        if (this.running) return;

        this.running = true;

        this.showSky();

    }

    showSky() {

        if (!this.sky || !this.intro) return;

        this.fadeGift();

        this.timers.push(

            setTimeout(() => {

                if (!this.running) return;

                this.sky.classList.add("active");

            }, 1200)

        );

    }

    fadeGift() {

        const gift = document.getElementById("gift-container");

        if (!gift) return;

        gift.classList.add("fade-out");

    }

    destroy() {

        this.running = false;

        this.timers.forEach(clearTimeout);

        this.timers.length = 0;

    }

}