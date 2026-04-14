import * as THREE from "three";
import Experience from "../Experience";
import Environment from "./Environment";
import TestCube from "./TestCube";

export default class World {
    experience: Experience;
    scene: THREE.Scene;
    resources: Experience["resources"];
    environment!: Environment;
    testCube!: TestCube;

    constructor() {
        this.experience = new Experience();
        this.scene = this.experience.scene;
        this.resources = this.experience.resources;

        // Wait for Resources
        this.resources.on("ready", () => {
            // Setup Objects in World
            this.testCube = new TestCube();
            this.environment = new Environment();
        });
    }

    update() {
        // Update Objects in World
    }
}
