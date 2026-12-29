/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect } from "react";
import { Trash_Context } from "./TrashContext.jsx";


export function TrashProvider({ children }) {

  const [Trash, setTrash] = useState(() => {
    try {
      const bound_Sequence_TrashStored = JSON.parse(localStorage.getItem("Trash"));
      return bound_Sequence_TrashStored ? bound_Sequence_TrashStored : -1;
    } catch {
      return -1;
    }
  });


  useEffect(() => {
    localStorage.setItem("Trash", JSON.stringify(Trash));
  }, [Trash]);

  return (
    <Trash_Context.Provider value={{ Trash, setTrash }}>
      {children}
    </Trash_Context.Provider>
  );
  
}