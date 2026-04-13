export type SourceLoaderType = "gltfModel" | "texture" | "cubeTexture";

export type Source = {
    name: string;
    type: SourceLoaderType;
    path: string | string[];
};

export type SourceType = Source[];