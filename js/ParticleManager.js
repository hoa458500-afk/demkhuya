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

        const duration = this.random(
    CONFIG.particles.duration * 0.8,
    CONFIG.particles.duration * 1.2
);

particle.style.animationDuration = `${duration}ms`;

particle.style.animationDelay =
`${this.random(0, 0.2)}s`;

        this.container.appendChild(particle);

        particle.addEventListener("animationend", () => {

            particle.remove();

        });

    }

    random(min, max) {

        return Math.random() * (max - min) + min;

    }

}