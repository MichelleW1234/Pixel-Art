
import { useContext } from "react";
import { PixelArtImages_Context } from "./PixelArtImagesContext.jsx";

export function usePixelArtImages() {
    return useContext(PixelArtImages_Context);
}