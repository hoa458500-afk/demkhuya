/**
 * ==========================================
 * Aurora 4.0
 * Sky
 * Build 003
 * ==========================================
 */

class Sky {

    constructor(container) {

        this.container = container;

        this.moon = null;

        this.stars = null;

        this.shootingStars = null;

        this.clouds = null;

        this.milkyWay = null;

        this.dust = null;

        this.treeWind = null;

        this.lunaMoth = null;

        this.firefly = null;

        this.bird = null;

    }

    init() {

    if (!this.container) return;

    setTimeout(() => {

    this.createMoon();

}, 300);

setTimeout(() => {

    this.createStars();

}, 800);

setTimeout(() => {

    this.createMilkyWay();

}, 1800);

setTimeout(() => {

    this.createClouds();

}, 3000);

setTimeout(() => {

    this.createDust();

}, 1200);

setTimeout(() => {

    this.createTree();

    const tree = document.getElementById("tree");

this.treeWind = new TreeWindManager(tree);

this.treeWind.init();

}, 1500);

this.shootingStars =
    new ShootingStarManager(this.container);

this.shootingStars.init();

this.lunaMoth = new LunaMothManager(this.container);

this.lunaMoth.init();

this.firefly = new FireflyManager(this.container);

this.firefly.init();

this.bird = new BirdManager(this.container);

this.bird.init();

}

    createMoon() {

        this.moon = new Moon(this.container);

        this.moon.init();

    }

    createStars() {

    this.stars = new StarsManager(this.container);

    this.stars.init();

}

createMilkyWay() {

    this.milkyWay =
        new MilkyWayManager(this.container);

    this.milkyWay.init();

}

createClouds() {

    this.clouds =
        new CloudManager(this.container);

    this.clouds.init();

}

destroy() {

    this.moon?.destroy();

    this.stars?.destroy();

    this.milkyWay?.destroy();

    this.clouds?.destroy();

    this.shootingStars?.destroy();

    this.firefly?.destroy();

    this.lunaMoth?.destroy();

    this.treeWind?.destroy();

    this.bird?.destroy();

    if (this.dust) {

        this.dust.destroy();

        this.dust = null;

    }

}

createDust() {

    this.dust = new DustManager(this.container);

    this.dust.init();

}

createTree() {

    const layer = document.createElement("div");

    layer.id = "tree-layer";

    const tree = document.createElement("img");

    tree.id = "tree";

    tree.src = "assets/trees/tree-left.webp";

    tree.alt = "Tree";

    layer.appendChild(tree);

    this.container.appendChild(layer);

}

}