/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect } from "react";
import { Gifs_Context } from "./GifsContext.jsx";


export function GifsProvider({ children }) {

  const [Gifs, setGifs] = useState(() => {
    try {
      const bound_Sequence_GifsStored = JSON.parse(localStorage.getItem("Gifs"));
      return bound_Sequence_GifsStored ? bound_Sequence_GifsStored : -1;
    } catch {
      return -1;
    }
  });


  useEffect(() => {
    localStorage.setItem("Gifs", JSON.stringify(Gifs));
  }, [Gifs]);

  return (
    <Gifs_Context.Provider value={{ Gifs, setGifs }}>
      {children}
    </Gifs_Context.Provider>
  );
  
}