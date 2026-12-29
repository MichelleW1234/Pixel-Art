import { useState } from "react";

import { usePixelArtImages } from "../../providers/PixelArtImages/UsePixelArtImages.jsx";

import Editingscreen from './ImageScreenComponents/Editingscreen.jsx';

import Plus from "../../assets/Plus.png";

import "./Homescreen.css";

const Homescreen = () => {

    const {PixelArtImages, setPixelArtImages} = usePixelArtImages();

    const [activeImage, setActiveImage] = useState(-1);

    return (
        <>

            {activeImage !== -1 && 
            <Editingscreen
                activeImage = {activeImage}
                setActiveImage = {setActiveImage}
            />}

            <h1>Select an Image:</h1>
            <div className='imagesContainer'>
                <button className="newImageButton" onClick = {() => setActiveImage(crypto.randomUUID())}> 
                    <img src = {Plus}/>
                </button>
                {Object.entries(PixelArtImages).map(([key, image]) => (
                    <div key={key} className="image">
                        {PixelArtImages[key]["image"].map((row, rowIndex) => (
                            row.map((value, colIndex) => (
                                <div key={rowIndex + " + " + colIndex} 
                                    className={
                                        PixelArtImages[key]["image"][rowIndex][colIndex] === 0
                                        ? "imageCell red"
                                        : PixelArtImages[key]["image"][rowIndex][colIndex] === 1
                                        ? "imageCell orange"
                                        : PixelArtImages[key]["image"][rowIndex][colIndex] === 2
                                        ? "imageCell yellow"
                                        : PixelArtImages[key]["image"][rowIndex][colIndex] === 3
                                        ? "imageCell green"
                                        : PixelArtImages[key]["image"][rowIndex][colIndex] === 4
                                        ? "imageCell blue"
                                        : PixelArtImages[key]["image"][rowIndex][colIndex] === 5
                                        ? "imageCell purple"
                                        : PixelArtImages[key]["image"][rowIndex][colIndex] === 6
                                        ? "imageCell black" 
                                        : PixelArtImages[key]["image"][rowIndex][colIndex] === 7
                                        ? "imageCell white" 
                                        : "imageCell blank"
                                    }
                                ></div>
                            ))
                        ))}

                        <div className = "imageHoverFlag">
                            <h2>{PixelArtImages[key]["title"].length > 30 ? PixelArtImages[key]["title"].slice(0, 30) + "..." : PixelArtImages[key]["title"]}</h2>
                            <div className='imageOptionsContainer'>
                                <button className="imageOptionsButtonNormal" onClick = {() => setActiveImage(key)}> &#9998; </button>
                                <button 
                                    className="imageOptionsButtonNormal" 
                                    onClick = {() => setPixelArtImages(prev => {

                                                        const updated = { ...prev };
                                                        delete updated[key];
                                                        return updated;   

                                                    })}
                                > X </button>
                            </div>
                        </div>

                    </div>
                    
                ))}
            </div>
        
        </>
    )

}

export default Homescreen
