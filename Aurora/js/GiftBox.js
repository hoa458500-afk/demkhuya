/**
 * ==========================================
 * Aurora 4.0
 * Gift Box
 * Build 002
 * ==========================================
 */

class GiftBox {

    constructor() {

    this.box = document.getElementById("gift-box");

    this.isOpened = false;

    this.onOpened = null;

    this.particleManager = new ParticleManager(this.box);

    this.messageManager = new MessageManager(
    document.getElementById("sky-scene")
);

    this.init();

}

    init() {

        if (!this.box) return;

        this.bindEvents();

    }

    bindEvents() {

        this.box.addEventListener("click", () => {

            this.open();

        });

    }

    open() {

        if (this.isOpened) return;

        this.isOpened = true;

        this.box.classList.add("open");

        this.particleManager.emit();

// Khởi động Aurora
if (typeof this.onOpened === "function") {

    this.onOpened();

}

// Hiện lời nhắn sau 300ms
setTimeout(() => {

    this.messageManager.show(
`Tặng bà một
bầu trời đêm thu nhỏ này.`
    );

}, 300);

        // Các bước tiếp theo của Build002 sẽ được
        // bổ sung ở những lần sau:
        //
        // - Phát âm thanh mở hộp
        // - Sinh hạt sáng
        // - Hiện lời nhắn
        // - Camera bay lên bầu trời

    }

}