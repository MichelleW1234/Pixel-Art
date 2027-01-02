import { useState } from "react";

import { usePixelArtImages } from "../../providers/PixelArtImages/UsePixelArtImages.jsx";

import Editingscreen from './ImageScreenComponents/Editingscreen.jsx';

import Plus from "../../assets/Plus.png";

import "./Homescreen.css";
import { useTrash } from "../../providers/Trash/UseTrash.jsx";

const Homescreen = () => {

    const {PixelArtImages, setPixelArtImages} = usePixelArtImages();
    const {Trash, setTrash} = useTrash();

    const [activeImage, setActiveImage] = useState(-1);

    return (
        <>

            {activeImage !== -1 && 
            <Editingscreen
                activeImage = {activeImage}
                setActiveImage = {setActiveImage}
            />}

            <div className='imagesContainer'>
                <button className="newImageButton" onClick = {() => setActiveImage(crypto.randomUUID())}> 
                    <img src = {Plus}/>
                </button>

                {Object.entries(PixelArtImages).length === 0 ? (

                    <div className="emptySpace"></div>

                ) : (

                    Object.entries(PixelArtImages)
                        .sort(([keyA, imageA], [keyB, imageB]) => imageB["saved"] - imageA["saved"])
                        .map(([key, image]) => (
                        <div key={key} className="imageContainer">
                            <div className="image">
                                {PixelArtImages[key]["image"][0].map((row, rowIndex) => (
                                    row.map((value, colIndex) => (
                                        <div key={rowIndex + " + " + colIndex} 
                                            className={
                                                PixelArtImages[key]["image"][0][rowIndex][colIndex] === 0
                                                ? "imageCell red"
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 1
                                                ? "imageCell orange"
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 2
                                                ? "imageCell yellow"
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 3
                                                ? "imageCell green"
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 4
                                                ? "imageCell blue"
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 5
                                                ? "imageCell pink"
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 6
                                                ? "imageCell purple"
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 7
                                                ? "imageCell brown" 
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 8
                                                ? "imageCell black" 
                                                : PixelArtImages[key]["image"][0][rowIndex][colIndex] === 9
                                                ? "imageCell white"
                                                : "imageCell blank"
                                            }
                                        ></div>
                                    ))
                                ))}

                                <div className = "imageHoverFlag">
                                    <div className='imageOptionsContainer'>
                                        <button className="imageOptionsButtonNormal" onClick = {() => setActiveImage(key)}> &#9776; </button>
                                        <button 
                                            className="imageOptionsButtonNormal" 
                                            onClick = {() => {

                                                setTrash(prev => ({
                                                    ...prev,
                                                    [key]: {
                                                                "title": PixelArtImages[key]["title"],
                                                                "image": PixelArtImages[key]["image"],
                                                                "saved": -1
                                                            }
                                                }));

                                                setPixelArtImages(prev => {

                                                    const updated = { ...prev };
                                                    delete updated[key];
                                                    return updated;

                                                });

                                            }}
                                        > X </button>
                                    </div>
                                </div>
                            </div>
                            <div className="infoContainer">
                                <h1>{PixelArtImages[key]["title"].length > 15 ? PixelArtImages[key]["title"].slice(0, 15) + "..." : PixelArtImages[key]["title"]}</h1>
                                <h2>{PixelArtImages[key]["saved"] === -1 ? "Restored" : "Saved: " + new Date(PixelArtImages[key]["saved"]).toLocaleString()}</h2>
                            </div>
                        </div>
                        
                    ))

                )}
            
            </div>
        
        </>
    )

}

export default Homescreen
