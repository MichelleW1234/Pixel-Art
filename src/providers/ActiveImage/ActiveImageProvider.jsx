/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect } from "react";
import { ActiveImage_Context } from "./ActiveImageContext.jsx";


export function ActiveImageProvider({ children }) {

  const [ActiveImage, setActiveImage] = useState(() => {
    try {
      const bound_Sequence_ActiveImageStored = JSON.parse(localStorage.getItem("ActiveImage"));
      return bound_Sequence_ActiveImageStored ? bound_Sequence_ActiveImageStored : -1;
    } catch {
      return -1;
    }
  });


  useEffect(() => {
    localStorage.setItem("ActiveImage", JSON.stringify(ActiveImage));
  }, [ActiveImage]);

  return (
    <ActiveImage_Context.Provider value={{ ActiveImage, setActiveImage }}>
      {children}
    </ActiveImage_Context.Provider>
  );
  
}