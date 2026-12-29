import {useState} from "react";

import { usePixelArtImages } from "../../providers/PixelArtImages/UsePixelArtImages";
import { useGifs } from "../../providers/Gifs/UseGifs";

import Editingscreen from "./GifsScreenComponents/Editingscreen.jsx";

import Plus from "../../assets/Plus.png";

import "./Gifscreen.css";


const Gifscreen = () => {

  const {Gifs, setGifs} = useGifs();
  const {PixelArtImages, setPixelArtImages} = usePixelArtImages();

  const [activeGif, setActiveGif] = useState(-1);


  return (
    <>

      {activeGif !== -1 &&
      <Editingscreen
        activeGif = {activeGif}
        setActiveGif = {setActiveGif}
      />}

      <h1>Your Gifs appear here: </h1>

      <div className='imagesContainer'>
        <button className="newImageButton" onClick = {() => setActiveGif(crypto.randomUUID())}> 
          <img src = {Plus}/>
        </button>
        {Object.entries(Gifs).map(([key, gif]) => (
          <div key={key} className="image">
              {PixelArtImages[Gifs[key]["gif"][0]]["image"].map((row, rowIndex) => (
                  row.map((value, colIndex) => (
                    <div key={rowIndex + " + " + colIndex} 
                        className={
                            PixelArtImages[Gifs[key]["gif"][0]]["image"][rowIndex][colIndex] === 0
                            ? "imageCell red"
                            : PixelArtImages[Gifs[key]["gif"][0]]["image"][rowIndex][colIndex] === 1
                            ? "imageCell orange"
                            : PixelArtImages[Gifs[key]["gif"][0]]["image"][rowIndex][colIndex] === 2
                            ? "imageCell yellow"
                            : PixelArtImages[Gifs[key]["gif"][0]]["image"][rowIndex][colIndex] === 3
                            ? "imageCell green"
                            : PixelArtImages[Gifs[key]["gif"][0]]["image"][rowIndex][colIndex] === 4
                            ? "imageCell blue"
                            : PixelArtImages[Gifs[key]["gif"][0]]["image"][rowIndex][colIndex] === 5
                            ? "imageCell purple"
                            : PixelArtImages[Gifs[key]["gif"][0]]["image"][rowIndex][colIndex] === 6
                            ? "imageCell black" 
                            : PixelArtImages[Gifs[key]["gif"][0]]["image"][rowIndex][colIndex] === 7
                            ? "imageCell white" 
                            : "imageCell blank"
                        }
                    ></div>
                  ))
              ))}
          </div>
        ))}
      </div>


    </>
  )

}

export default Gifscreen
