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

    }

    showSky() {

    if (!this.sky || !this.intro) return;

    this.fadeGift();

    this.sky.classList.add("active");

}

fadeGift() {

        const gift = document.getElementById("gift-container");

        if (!gift) return;

        gift.classList.add("fade-out");

    }

}