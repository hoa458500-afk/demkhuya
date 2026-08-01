/**
 * ==========================================
 * Aurora Engine
 * Easter Egg
 * Last Firefly
 * ------------------------------------------
 * Hidden Moment #02
 * ==========================================
 */

class LastFirefly {

    constructor(container, message) {

        this.container = container;

        this.message = message;

        this.element = null;

        this.active = false;

        this.triggered = false;

        this.x = 0;

        this.y = 0;

        this.animationId = null;

        this.time = Math.random() * Math.PI * 2;

this.waveSpeed = 0.018;

this.waveWidth = 6;

this.waveHeight = 4;

    }


    create() {

        if (this.element) return;


        this.element = document.createElement("div");

        this.element.className =
            "last-firefly";


        this.container.appendChild(
            this.element
        );


        this.x =
            this.container.clientWidth * 0.72;


        this.y =
            this.container.clientHeight * 0.65;


        this.render();

        this.start();


        this.bind();


        this.active = true;

    }

    start() {

    cancelAnimationFrame(this.animationId);

    this.update();

}


    bind() {

        this.element.addEventListener(
            "click",
            () => {

                this.trigger();

            }
        );

    }

    update() {

    if (!this.element) return;

    this.time += this.waveSpeed;

    this.x +=
        Math.sin(this.time * 0.4) * 0.08;

    this.y +=
        Math.cos(this.time * 0.35) * 0.05;

    this.render();

    this.animationId =
        requestAnimationFrame(() => {

            this.update();

        });

}


    trigger() {

        this.element.style.pointerEvents = "none";

this.element.style.opacity = ".9";

this.flyAway();

setTimeout(() => {

    this.message.show(
        "Cảm ơn vì đã ở đây đến tận bây giờ. 🤍"
    );

},1500);


    }


    flyAway() {

    cancelAnimationFrame(this.animationId);

    const move = () => {

        this.x +=
            (this.container.clientWidth * 0.5 - this.x)
            * 0.02;

        this.y -= 1.2;

        this.render();

        if (this.y > -30) {

            this.animationId =
                requestAnimationFrame(move);

        } else {

            this.destroy();

        }

    };

    move();

}


    render() {

        if (!this.element) return;


        this.element.style.transform =
            `
            translate3d(
            ${this.x}px,
            ${this.y}px,
            0)
            `;

    }


    destroy() {


        cancelAnimationFrame(
            this.animationId
        );


        this.element?.remove();


        this.element = null;


    }

}