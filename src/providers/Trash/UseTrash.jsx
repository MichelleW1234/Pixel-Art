
import { useContext } from "react";
import { Trash_Context } from "./TrashContext.jsx";

export function useTrash() {
    return useContext(Trash_Context);
}