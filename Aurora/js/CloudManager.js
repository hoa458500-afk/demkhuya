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

    "assets/clouds/cloud-01.webp",

    "assets/clouds/cloud-01.webp",

    "assets/clouds/cloud-01.webp"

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

        }, this.random(1000,9000));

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

    if (layer.name === "far") {

    cloud.style.filter = "blur(18px) brightness(.9)";

}

else if (layer.name === "mid") {

    cloud.style.filter = "blur(12px) brightness(.92)";

}

else {

    cloud.style.filter = "blur(8px) brightness(.95)";

}

if (layer.name === "mid")
    cloud.style.filter = "blur(12px)";

if (layer.name === "near")
    cloud.style.filter = "blur(8px)";

    cloud.style.setProperty("--cloud-scale", layer.scale);
    cloud.style.animationDuration = `${this.random(12, 20)}s`;

    wrapper.appendChild(cloud);
    this.container.appendChild(wrapper);

    this.clouds.push(wrapper);

    const lifetime = layer.duration * 1000;

    const timer = setTimeout(() => {

    this.removeCloud(wrapper);

    if (this.container) {

        setTimeout(() => {

            this.spawnCloud();

        }, this.random(2000,7000));

    }

}, lifetime);

this.timers.push(timer);

    switch (layer.name) {

    case "far":
        wrapper.style.zIndex = 19;
        break;

    case "mid":
        wrapper.style.zIndex = 21;
        break;

    case "near":
        wrapper.style.zIndex = 22;
        break;

}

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

    if (roll < 0.35) {

        return {

    name: "far",

    scale: 0.25,

    opacity: 0.025,

    duration: 260

};

    }

    if (roll < 0.80) {

        return {

            name: "mid",

            scale: 0.40,
opacity: 0.045,
duration: 220

        };

    }

    return {

        name: "near",

        scale: 0.55,
opacity: 0.065,
duration: 170

    };

}

    randomTop(layer) {

    switch (layer) {

        case "far":

    return this.random(2,8);

case "mid":

    return this.random(6,14);

case "near":

    return this.random(10,18);

        default:

            return 12;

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