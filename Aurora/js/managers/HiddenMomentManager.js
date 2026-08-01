/**
 * ==========================================
 * Aurora Engine
 * Hidden Moment Manager
 * ------------------------------------------
 * Serenity Hidden Moment
 * ==========================================
 */

class HiddenMomentManager {

    constructor(sky, message) {

        this.sky = sky;
        this.message = message;

        // 60 giây không thao tác
        this.idleDelay = 60000;

        this.idleTimer = null;

        // Chỉ chạy 1 lần
        this.serenityTriggered = false;

        // Đang chạy hiệu ứng
        this.serenityRunning = false;

    }

    //=========================================
    // START
    //=========================================

    start() {

        this.resetIdleTimer();

    }

    //=========================================
    // USER ACTIVITY
    //=========================================

    onUserActivity() {

        if (this.serenityTriggered) return;

        this.resetIdleTimer();

    }

    //=========================================
    // RESET TIMER
    //=========================================

    resetIdleTimer() {

        if (this.serenityTriggered) return;

        clearTimeout(this.idleTimer);

        this.idleTimer = setTimeout(() => {

            this.startSerenity();

        }, this.idleDelay);

    }

    //=========================================
    // START SERENITY
    //=========================================

    startSerenity() {

        if (this.serenityTriggered) return;

        if (this.serenityRunning) return;

        this.serenityTriggered = true;
        this.serenityRunning = true;

        console.log("🌙 Hidden Moment : Serenity");

        this.sky.firefly.startSerenity(() => {

            // Hiện lời nhắn
            this.message.show(
                CONFIG.message.serenity.text
            );

            // Chờ hết thời gian hiển thị
            setTimeout(() => {

                // Đom đóm tản ra
                this.sky.firefly.startScatter();


               setTimeout(() => {

               this.sky.createLastFirefly();

              }, 5000);


              this.serenityRunning = false;

                console.log("✨ Serenity Finished");

            }, CONFIG.message.duration);

        });

    }

    //=========================================
    // DESTROY
    //=========================================

    destroy() {

        clearTimeout(this.idleTimer);

    }

}