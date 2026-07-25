/**
 * ==========================================
 * Aurora 4.0
 * Particle Manager
 * Build 002
 * ==========================================
 */

class ParticleManager {

    constructor(container) {

        this.container = container;

    }

    emit() {

        if (!this.container) return;

        for (let i = 0; i < CONFIG.particles.count; i++) {

            this.createParticle();

        }

    }

    createParticle() {

        const particle = document.createElement("div");

        particle.className = "aurora-particle";

        const size = this.random(
            CONFIG.particles.minSize,
            CONFIG.particles.maxSize
        );

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.left = "50%";
        particle.style.top = "50%";

        particle.style.background =
            CONFIG.particles.colors[
                Math.floor(
                    Math.random() * CONFIG.particles.colors.length
                )
            ];

        const x = this.random(-120, 120);
        const y = this.random(-320, -180);

        particle.style.setProperty("--move-x", `${x}px`);
        particle.style.setProperty("--move-y", `${y}px`);

        particle.style.animationDuration =
            `${CONFIG.particles.duration}ms`;

        this.container.appendChild(particle);

        particle.addEventListener("animationend", () => {

            particle.remove();

        });

    }

    random(min, max) {

        return Math.random() * (max - min) + min;

    }

}