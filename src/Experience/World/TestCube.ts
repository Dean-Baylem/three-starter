import * as THREE from "three";
import Experience from "../Experience";

export default class TestCube {
    experience: Experience;
    scene: THREE.Scene;
    resources: Experience["resources"];
    geometry!: THREE.BoxGeometry;
    material!: THREE.MeshStandardMaterial;
    mesh!: THREE.Mesh;

    constructor() {
        this.experience = new Experience();
        this.scene = this.experience.scene;
        this.resources = this.experience.resources;

        this.setGeometry();
        this.setTextures();
        this.setMaterial();
        this.setMesh();
    }

    setGeometry() {
        this.geometry = new THREE.BoxGeometry(1, 1, 1);
    }

    setTextures()
    {
        // Add Texture Code
    }

    setMaterial() {
        this.material = new THREE.MeshStandardMaterial({
        });
    }

    setMesh() {
        this.mesh = new THREE.Mesh(this.geometry, this.material);
        this.scene.add(this.mesh);
    }
}