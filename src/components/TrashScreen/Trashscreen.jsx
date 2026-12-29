import { useTrash } from "../../providers/Trash/UseTrash";
import "./Trashscreen.css";

const Trashscreen = () => {

    const {Trash, setTrash} = useTrash();

    return (

        <>
            <h1 className="emptySpace"> Your Trash will appear here. </h1>
        </>

    )
}

export default Trashscreen;
