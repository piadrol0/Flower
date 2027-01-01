import manifest from "./images.json";

/* public/images, with real sizes and a description for people who can’t see them. */

export type Picture = { src: string; width: number; height: number; alt: string };
export type PictureName = keyof typeof manifest;
export const image = (name: PictureName): Picture => manifest[name];
