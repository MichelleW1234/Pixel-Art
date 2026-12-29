
import { useContext } from "react";
import { ActiveImage_Context } from "./ActiveImageContext.jsx";

export function useActiveImage() {
    return useContext(ActiveImage_Context);
}