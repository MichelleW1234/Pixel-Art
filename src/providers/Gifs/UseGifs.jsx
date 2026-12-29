
import { useContext } from "react";
import { Gifs_Context } from "./GifsContext.jsx";

export function useGifs() {
    return useContext(Gifs_Context);
}