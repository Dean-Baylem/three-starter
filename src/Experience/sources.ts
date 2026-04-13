import type { SourceType } from "../types/SourceType";

export const sources: SourceType = [
    {
        name: "cityModel",
        type: "gltfModel",
        path: "/models/city.glb",
    },
    {
        name: "roadTexture",
        type: "texture",
        path: "/textures/road.jpg",
    },
    {
        name: "skybox",
        type: "cubeTexture",
        path: [
            "/textures/skybox/px.jpg",
            "/textures/skybox/nx.jpg",
            "/textures/skybox/py.jpg",
            "/textures/skybox/ny.jpg",
            "/textures/skybox/pz.jpg",
            "/textures/skybox/nz.jpg",
        ],
    },
];
