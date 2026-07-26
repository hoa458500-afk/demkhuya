/**
 * ==========================================
 * Aurora 4.0
 * Tree Wind Manager
 * Build 001
 * ==========================================
 */

class TreeWindManager {

    constructor(tree) {

        this.tree = tree;

    }

    init() {

        if (!this.tree) return;

        this.tree.classList.add("tree-wind");

    }

    destroy() {

        if (!this.tree) return;

        this.tree.classList.remove("tree-wind");

    }

}