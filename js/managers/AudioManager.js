/**
 * ==========================================
 * Aurora 4.0
 * Audio Manager
 * Build 001
 * ==========================================
 */

class AudioManager {

    constructor() {

    this.bgm = new Audio("assets/audio/aurora-ost.mp3");

    this.gift = null;
    this.magic = null;
    this.whoosh = null;

    this.started = false;

    this.fadeRAF = null;

    this.targetVolume = 0.20;

    this.fadeDuration = 2000;

    this.fadeOutDuration = 1500;

    this.configure();

}

    configure() {

    this.bgm.loop = true;
    this.bgm.volume = 0;

}

    start() {

        if (this.started) return;

        this.started = true;

        this.bgm.play().then(() => {

    this.fadeIn();

}).catch(() => {});

    }

    destroy() {

    cancelAnimationFrame(this.fadeRAF);

    this.fadeOut();

    this.started = false;

}

    playGift() {

    if (!this.gift) return;

    this.gift.currentTime = 0;
    this.gift.play().catch(() => {});

}

    playMagic() {

    if (!this.magic) return;

    this.magic.currentTime = 0;
    this.magic.play().catch(() => {});

}

    playWhoosh() {

    if (!this.whoosh) return;

    this.whoosh.currentTime = 0;
    this.whoosh.play().catch(() => {});

}

fadeIn() {

    cancelAnimationFrame(this.fadeRAF);

    const start = performance.now();

    const animate = (time) => {

        const progress = Math.min(
            (time - start) / this.fadeDuration,
            1
        );

        this.bgm.volume = progress * this.targetVolume;

        if (progress < 1) {

            this.fadeRAF = requestAnimationFrame(animate);

        } else {

            this.bgm.volume = this.targetVolume;
            this.fadeRAF = null;

        }

    };

    this.fadeRAF = requestAnimationFrame(animate);

}

fadeOut() {

    cancelAnimationFrame(this.fadeRAF);

    const start = performance.now();

    const beginVolume = this.bgm.volume;

    const animate = (time) => {

        const progress = Math.min(
            (time - start) / this.fadeOutDuration,
            1
        );

        this.bgm.volume =
            beginVolume * (1 - progress);

        if (progress < 1) {

            this.fadeRAF =
                requestAnimationFrame(animate);

        } else {

            this.bgm.volume = 0;
            this.bgm.pause();
            this.bgm.currentTime = 0;
            this.fadeRAF = null;

        }

    };

    this.fadeRAF = requestAnimationFrame(animate);

}

}