import { useTrash } from "../../providers/Trash/UseTrash.jsx";

import "./Trashscreen.css";

const Trashscreen = () => {

    const {Trash, setTrash} = useTrash();

    return (

        <div className='imagesContainer'>

           {Object.entries(Trash).length === 0 ? (

                <>
                    <div className="emptySpace"></div>
                    <div className="emptySpace"></div>
                    <div className="emptySpace"></div>
                </>

           ) : (

                Object.entries(Trash).map(([key, image]) => (

                    <div key = {key}></div>
                    
                ))

           )}

        </div>

    )
}

export default Trashscreen;
