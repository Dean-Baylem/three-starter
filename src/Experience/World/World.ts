import * as THREE from "three";
import Experience from "../Experience";
import Environment from "./Environment";

export default class World {
    experience: Experience
    scene: THREE.Scene
    resources: Experience["resources"]
    environment!: Environment

    constructor() {
        this.experience = new Experience();
        this.scene = this.experience.scene;
        this.resources = this.experience.resources;

        // Wait for Resources
        this.resources.on('ready' , () => {
            // Setup Objects in World
            this.environment = new Environment();
        })
    }

    update() {
        // Update Objects in World
    }
}