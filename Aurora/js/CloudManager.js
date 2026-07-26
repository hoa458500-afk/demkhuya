/**
 * ==========================================
 * Aurora Engine
 * Cloud Manager
 * ------------------------------------------
 * Infinite cinematic cloud system.
 * ==========================================
 */

class CloudManager {

    constructor(container) {

    this.container = container;

    this.clouds = [];

    this.timers = [];   // <-- thêm lại dòng này

    this.maxClouds = 7;

    this.images = [
        "assets/clouds/cloud-1.webp",
        "assets/clouds/cloud-2.webp",
        "assets/clouds/cloud-3.webp"
    ];

}
    init() {

    if (!this.container) return;

    this.destroy();

    this.spawnInitialClouds();

}

    spawnInitialClouds() {

    for (let i = 0; i < this.maxClouds; i++) {

        setTimeout(() => {

            if (!this.container) return;

            this.spawnCloud();

        }, this.random(0, 18000));

    }

}

    spawnCloud() {

    if (!this.container) return;

    const wrapper = document.createElement("div");
    wrapper.className = "cloud-wrapper";

    const cloud = document.createElement("img");
    cloud.className = "aurora-cloud";
    cloud.src = this.randomImage();

    const layer = this.randomLayer();

    wrapper.dataset.layer = layer.name;
    wrapper.style.top = `${this.randomTop(layer.name)}%`;
    wrapper.style.left = "-700px";
    wrapper.style.animationDuration = `${layer.duration}s`;

    cloud.style.opacity = layer.opacity;
    cloud.style.setProperty("--cloud-scale", layer.scale);
    cloud.style.animationDuration = `${this.random(12, 20)}s`;

    wrapper.appendChild(cloud);
    this.container.appendChild(wrapper);

    this.clouds.push(wrapper);

    const lifetime = layer.duration * 1000;

    const timer = setTimeout(() => {

        this.timers.push(timer);

        this.removeCloud(wrapper);

        if (this.container) {

            setTimeout(() => {

                this.spawnCloud();

            }, this.random(2000, 7000));

        }

    }, lifetime);

}

        removeCloud(wrapper) {

    if (!wrapper) return;

    const index = this.clouds.indexOf(wrapper);

    if (index !== -1) {
        this.clouds.splice(index, 1);
    }

    if (wrapper.parentNode) {
        wrapper.parentNode.removeChild(wrapper);
    }

}

    randomLayer() {

        const roll = Math.random();

        if (roll < 0.30) {

            return {

                name: "far",

                scale: 1.45,

                opacity: 0.06,

                duration: 135

            };

        }

        if (roll < 0.75) {

            return {

                name: "mid",

                scale: 1.05,

                opacity: 0.11,

                duration: 90

            };

        }

        return {

            name: "near",

            scale: 0.75,

            opacity: 0.18,

            duration: 55

        };

    }

    randomTop(layer) {

        switch (layer) {

            case "far":

                return this.random(3,18);

            case "mid":

                return this.random(12,32);

            case "near":

                return this.random(22,46);

            default:

                return 20;

        }

    }

    randomImage() {

        return this.images[

            Math.floor(

                Math.random() * this.images.length

            )

        ];

    }

    random(min, max) {

        return min + Math.random() * (max - min);

    }

    destroy() {

    this.timers.forEach(clearTimeout);
    this.timers.length = 0;

    this.clouds.forEach(cloud => {

        if (cloud.parentNode) {
            cloud.parentNode.removeChild(cloud);
        }

    });

    this.clouds.length = 0;

}

}