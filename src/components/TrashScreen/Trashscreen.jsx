import { useTrash } from "../../providers/Trash/UseTrash.jsx";
import { usePixelArtImages } from "../../providers/PixelArtImages/UsePixelArtImages.jsx";
import { useState } from "react";

import "./Trashscreen.css";

const Trashscreen = () => {

    const { Trash, setTrash } = useTrash();
    const { PixelArtImages, setPixelArtImages } = usePixelArtImages();

    const [selected, setSelected] = useState([]);


    const selection = (key) => {

        if (selected.includes(key)) {

            setSelected(prev => prev.filter(k => k !== key));

        } else {

            setSelected(prev => [...prev, key]);

        }
            
    }


    const restore = () => {

        setPixelArtImages(prev => ({

            ...prev,
            ...Object.fromEntries(
                selected.map(key => [key, Trash[key]])
            )

        }));

        setTrash(prev =>
            Object.fromEntries(
                Object.entries(prev).filter(([key]) => !selected.includes(key))
            )
        );

        setSelected([]);

    }


    const deletePermanently = () => {

        setTrash(prev =>
            Object.fromEntries(
                Object.entries(prev).filter(([key]) => !selected.includes(key))
            )
        );

        setSelected([]);

    }




    return (

        <>

            <div className='imagesContainer'>

                {Object.entries(Trash).length === 0 ? (

                    <div className="emptySpace"></div>   

                ) : (

                    Object.entries(Trash).map(([key, image]) => (

                        <div 
                            className="trashImageContainer"
                            key={key}
                        >
                            <div 
                                className={selected.includes(key) ? "trashImageSelected" : "trashImageNonselected"}
                                onClick={() => selection(key)}
                            >
                                <div className="trashImage">
                                    {Trash[key]["image"][0].map((row, rowIndex) => (
                                        row.map((value, colIndex) => (
                                            <div key={rowIndex + " + " + colIndex}
                                                className={
                                                    Trash[key]["image"][0][rowIndex][colIndex] === 0
                                                    ? "imageCell red"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 1
                                                    ? "imageCell orange"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 2
                                                    ? "imageCell yellow"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 3
                                                    ? "imageCell green"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 4
                                                    ? "imageCell blue"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 5
                                                    ? "imageCell pink"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 6
                                                    ? "imageCell purple"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 7
                                                    ? "imageCell brown"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 8
                                                    ? "imageCell black"
                                                    : Trash[key]["image"][0][rowIndex][colIndex] === 9
                                                    ? "imageCell white"
                                                    : "imageCell blank"
                                                }
                                            ></div>
                                        ))
                                    ))}
                                </div>
                            </div>
                            <h1>{Trash[key]["title"].length > 15 ? Trash[key]["title"].slice(0, 15) + "..." : Trash[key]["title"]}</h1>
                        </div>

                    ))

                )}

            </div>

            <div className="buttonRow">
                <button className="buttonNormal" onClick={() => restore()}> Restore Selections </button>
                <button className="buttonNormal" onClick={() => deletePermanently()}> Delete Selections Permanently </button>
            </div>

        </>

    )
}

export default Trashscreen;
