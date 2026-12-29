import {useState} from "react";

import { usePixelArtImages } from '../../../providers/PixelArtImages/UsePixelArtImages.jsx';

import GIF from 'gif.js';
import Plus from "../../../assets/Plus.png";

import "./Editingscreen.css";
import "../../ImagesScreen/Homescreen.css";


const Editingscreen = ({activeGif, setActiveGif}) => {

  const {PixelArtImages, setPixelArtImages} = usePixelArtImages();

  const [frames, setFrames] = useState([]);

  const createGif = () => {

    const gif = new GIF({
        workers: 2,
        quality: 10
    });

    // Add each canvas frame
    frames.forEach(frame => {
        gif.addFrame(frame, { delay: 200 });
    });

    // Generate GIF
    gif.on('finished', blob => {

      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'animation.gif';
      link.click();

      URL.revokeObjectURL(url);

    });

    gif.render();
  }



  return (

    <div className="floatingFlag">

      <h1>Select Images for your frames: </h1>
      {Object.entries(PixelArtImages).length === 0 ? (
        
        <h2 className="emptySpace">You have created no images.</h2>
      
      ) : (

        <div className='selectionImagesContainer'>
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
              </div>
              
          ))}
        </div>

      )}
    
      <h1>Create Gif:</h1>
      <div className="gifContainer">
        {frames.length > 0 ? (

          frames.map((frame, index) => (
            <div></div>
          ))

        ) : (

          <h2 className="emptySpace"> Your frames will appear here. </h2>

        )}
        
      </div>

      <div className="dropDownContainer">
        <button className = "buttonNormal" onClick = {() => setActiveGif(-1)}> Cancel</button>
        <button className = "buttonNormal" onClick = {() => createGif()}>Create Gif</button>
      </div>
    </div>

  )

}

export default Editingscreen;
