import { Link } from 'react-router-dom';

import { usePixelArtImages } from "../providers/PixelArtImages/UsePixelArtImages.jsx";
import { useActiveImage } from '../providers/ActiveImage/UseActiveImage.jsx';

import "./Homescreen.css";

const Homescreen = () => {

    const {PixelArtImages, setPixelArtImages} = usePixelArtImages();
    const {ActiveImage, setActiveImage} = useActiveImage();

    return (
        <div className="screen">
            <h1>Select an Image:</h1>
            <div className='imagesContainer'>
                {Object.entries(PixelArtImages).map(([key, image]) => (
                    <div key={key} className='imageContainer'>
                        <div className="image">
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
                        </div>
                        <h2>{PixelArtImages[key]["title"].length > 25 ? PixelArtImages[key]["title"].slice(0, 30) + "..." : PixelArtImages[key]["title"]}</h2>
                        <div className='imageOptionsContainer'>
                            <Link to = "/edit" className="imageOptionsButtonNormal" onClick = {() => setActiveImage(key)}> &#9998; </Link>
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
                ))}
                <Link to = "/edit" className="newImageButton" onClick = {() => setActiveImage(crypto.randomUUID())}> 
                
                </Link>
            </div>
        
        </div>
    )

}

export default Homescreen
