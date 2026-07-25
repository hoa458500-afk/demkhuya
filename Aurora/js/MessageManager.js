/**
 * ==========================================
 * Aurora 4.0
 * Message Manager
 * Build 002
 * ==========================================
 */

class MessageManager {

    constructor(container) {

        this.container = container;
        this.message = null;

    }

    show(text) {

        if (this.message) {

            this.message.remove();

        }

        this.message = document.createElement("div");

        this.message.id = "aurora-message";

        this.message.innerHTML = text.replace(/\n/g, "<br>");

        this.container.appendChild(this.message);

        requestAnimationFrame(() => {

            this.message.classList.add("show");

        });

        setTimeout(() => {

            this.hide();

        }, CONFIG.message.duration);

    }

    hide() {

        if (!this.message) return;

        this.message.classList.remove("show");

        this.message.classList.add("hide");

        this.message.addEventListener("animationend", () => {

            this.message?.remove();
            this.message = null;

        }, { once: true });

    }

}