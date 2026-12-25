import {useState} from 'react';

import "./Homescreen.css";

const Homescreen = () => {

    const [blankImage, setBlankImage] = useState(Array.from({ length: 32 }, () => Array(32).fill(-1)));
    const [activeColor, setActiveColor] = useState(-1);
    const [tool, setTool] = useState(0);

    const changeColor = (row, col) => {

        setBlankImage(prev => {

            const copy = [...prev];

            copy[row][col] = activeColor;

            return copy;

        });

    }

    return (
        <div className = "screen">

            <div className='buttonRow'>
                <button onClick = {() => setActiveColor(0)} className={activeColor === 0 ? "buttonActive": "buttonNormal"}>red</button>
                <button onClick = {() => setActiveColor(1)} className={activeColor === 1 ? "buttonActive": "buttonNormal"}>orange</button>
                <button onClick = {() => setActiveColor(2)} className={activeColor === 2 ? "buttonActive": "buttonNormal"}>yellow</button>
                <button onClick = {() => setActiveColor(3)} className={activeColor === 3 ? "buttonActive": "buttonNormal"}>green</button>
                <button onClick = {() => setActiveColor(4)} className={activeColor === 4 ? "buttonActive": "buttonNormal"}>blue</button>
                <button onClick = {() => setActiveColor(-1)} className={activeColor === -1 ? "buttonActive": "buttonNormal"}>Blank</button>
            </div>
            <div className='buttonRow'>
                <button onClick = {() => setTool(0)} className={tool === 0 ? "buttonActive": "buttonNormal"}> Click </button>
                <button onClick = {() => setTool(1)} className={tool === 1 ? "buttonActive": "buttonNormal"}> Hover </button>
            </div>

            <div className="pixelArtGrid">
                {blankImage.map((row, rowIndex) => (
                    row.map((value, colIndex) => (
                        <div key={rowIndex + " + " + colIndex} 
                            className={
                                blankImage[rowIndex][colIndex] === 0
                                ? "pixelArtGridCell pixelArtGridCellRed"
                                : blankImage[rowIndex][colIndex] === 1
                                ? "pixelArtGridCell pixelArtGridCellOrange"
                                : blankImage[rowIndex][colIndex] === 2
                                ? "pixelArtGridCell pixelArtGridCellYellow"
                                : blankImage[rowIndex][colIndex] === 3
                                ? "pixelArtGridCell pixelArtGridCellGreen"
                                : blankImage[rowIndex][colIndex] === 4
                                ? "pixelArtGridCell pixelArtGridCellBlue"
                                : "pixelArtGridCell"
                            }
                            onMouseEnter={() => {

                                if (tool === 1) {
                                    
                                    changeColor(rowIndex, colIndex);

                                }

                            }}
                            onClick={() => {

                                if (tool === 0) {
                                    changeColor(rowIndex, colIndex);

                                }

                            }}
                        ></div>
                    ))
                ))}
            </div>

            <div className='buttonRow'>
                <button className={tool === 1 ? "buttonActive": "buttonNormal"}>Save Image</button>
                <button className={tool === 1 ? "buttonActive": "buttonNormal"}>Clear Image</button>
            </div>

        </div>
    )
}

export default Homescreen
