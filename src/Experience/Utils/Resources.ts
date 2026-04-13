import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";
import type { Source, SourceType } from "../../types/SourceType";
import EventEmitter from "./EventEmitter";

export default class Resources extends EventEmitter {
    sources: SourceType;
    items: Record<string, any>;
    toLoad: number;
    loaded: number;
    gltfLoader: GLTFLoader;
    textureLoader: THREE.TextureLoader;
    cubeTextureLoader: THREE.CubeTextureLoader;

    constructor(sources: SourceType) {
        super();

        this.sources = sources;

        this.items = {};
        this.toLoad = this.sources.length;
        this.loaded = 0;
        this.gltfLoader = new GLTFLoader();
        this.textureLoader = new THREE.TextureLoader();
        this.cubeTextureLoader = new THREE.CubeTextureLoader();

        this.startLoading();
    }

    startLoading() {
        const loaderMap = {
            gltfModel: this.gltfLoader,
            texture: this.textureLoader,
            cubeTexture: this.cubeTextureLoader,
        };

        for (const source of this.sources) {
            if (source.type === "cubeTexture") {
                this.cubeTextureLoader.load(source.path as string[], (file) => this.sourceLoaded(source, file));
            } else {
                const loader = loaderMap[source.type];
                loader.load(source.path as string, (file) => this.sourceLoaded(source, file));
            }
        }
    }

    sourceLoaded(source: Source, file: any) {
        this.items[source.name] = file;
        this.loaded++;

        if (this.loaded === this.toLoad) {
            this.trigger("ready");
        }
    }
}