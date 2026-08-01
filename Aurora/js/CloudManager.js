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

    this.running = false;

    this.clouds = [];

    this.timers = [];   // <-- thêm lại dòng này

    this.maxClouds = 7;

    this.images = {

    far: [

        "assets/clouds/cloud-01.webp",
        "assets/clouds/cloud-05.webp"

    ],

    mid: [

        "assets/clouds/cloud-01.webp",
        "assets/clouds/cloud-02.webp"

    ],

    near: [

        "assets/clouds/cloud-02.webp",
        "assets/clouds/cloud-03.webp",
        "assets/clouds/cloud-06.webp"

    ],

    rare: [

        "assets/clouds/cloud-04.webp"

    ]

};

}
    init() {

    if (this.running) return;

    if (!this.container) return;

    this.running = true;

    this.spawnInitialClouds();

}

    spawnInitialClouds() {

    for (let i = 0; i < this.maxClouds; i++) {

    const timer = setTimeout(() => {

        if (!this.container) return;

        this.spawnCloud();

    }, this.random(1000, 9000));

    this.timers.push(timer);

}

}

createCloud(left) {

    const wrapper = document.createElement("div");
    wrapper.className = "cloud-wrapper";

    const layer = this.randomLayer();

    const cloud = document.createElement("img");
    cloud.className = "aurora-cloud";
    cloud.src = this.randomImage(layer.name);

    wrapper.dataset.layer = layer.name;
    wrapper.style.top = `${this.randomTop(layer.name)}%`;
    wrapper.style.left = `${left}px`;
    wrapper.style.animationDuration = `${layer.duration}s`;

    cloud.style.opacity = layer.opacity;

    if (layer.name === "far") {

        cloud.style.filter = "blur(12px) brightness(1)";

    }
    else if (layer.name === "mid") {

        cloud.style.filter = "blur(8px) brightness(1)";

    }
    else {

        cloud.style.filter = "blur(5px) brightness(1.05)";

    }

    cloud.style.setProperty("--cloud-scale", layer.scale);
    cloud.style.animationDuration = `${this.random(12, 20)}s`;

    switch (layer.name) {

        case "far":
            wrapper.style.zIndex = 18;
            break;

        case "mid":
            wrapper.style.zIndex =
                Math.random() < 0.5 ? 20 : 30;
            break;

        case "near":
            wrapper.style.zIndex = 31;
            break;

    }

    wrapper.appendChild(cloud);
    this.container.appendChild(wrapper);

    this.clouds.push(wrapper);

    return {
        wrapper,
        layer
    };

}

    spawnCloud() {

    if (!this.running) return;

    if (!this.container) return;

    const {
        wrapper,
        layer
    } = this.createCloud(-700);

    const lifetime = layer.duration * 1000;

    const timer = setTimeout(() => {

        this.removeCloud(wrapper);

        if (this.container) {

            setTimeout(() => {

                if (!this.running) return;

                this.spawnCloud();

            }, this.random(2000, 7000));

        }

    }, lifetime);

    this.timers.push(timer);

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

    opacity: 0.10,

    duration: 260

};

    }

    if (roll < 0.80) {

        return {

            name: "mid",

            scale: 0.40,
opacity: 0.16,
duration: 220

        };

    }

    return {

        name: "near",

        scale: 0.55,
opacity: 0.22,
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

    randomImage(layerName) {

    const pool = this.images[layerName] ?? this.images.mid;

    return pool[
        Math.floor(Math.random() * pool.length)
    ];

}

    random(min, max) {

        return min + Math.random() * (max - min);

    }

    destroy() {

    this.running = false;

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