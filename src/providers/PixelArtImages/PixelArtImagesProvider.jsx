import { useState, useEffect } from "react";
import { PixelArtImages_Context } from "./PixelArtImagesContext.jsx";


export function PixelArtImagesProvider({ children }) {

  const [PixelArtImages, setPixelArtImages] = useState(() => {
    try {
      const bound_Sequence_PixelArtImagesStored = JSON.parse(localStorage.getItem("PixelArtImages"));
      return bound_Sequence_PixelArtImagesStored ? bound_Sequence_PixelArtImagesStored : {};
    } catch {
      return  {};
    }
  });


  useEffect(() => {
    localStorage.setItem("PixelArtImages", JSON.stringify(PixelArtImages));
  }, [PixelArtImages]);

  return (
    <PixelArtImages_Context.Provider value={{ PixelArtImages, setPixelArtImages }}>
      {children}
    </PixelArtImages_Context.Provider>
  );
  
}