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
    this.hideTimer = null;
    this.hideTimer = null;

}

    show(text) {

        if (this.message) {

    this.message.remove();
    this.message = null;

}

clearTimeout(this.hideTimer);

clearTimeout(this.hideTimer);

        this.message = document.createElement("div");

        this.message.id = "aurora-message";

        const lines = text.split("\n");

this.message.innerHTML = lines
    .map((line, index) =>
        `<span class="message-line" style="animation-delay:${index * 0.35}s">${line}</span>`
    )
    .join("");

        this.container.appendChild(this.message);

        requestAnimationFrame(() => {

            this.message.classList.add("show");

        });

        this.hideTimer = setTimeout(() => {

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