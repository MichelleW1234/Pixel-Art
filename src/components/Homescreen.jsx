import {useState, useEffect} from 'react';

import "./Homescreen.css";

const Homescreen = () => {

    const [blankImage, setBlankImage] = useState(Array.from({ length: 32 }, () => Array(32).fill(-1)));
    const [activeColor, setActiveColor] = useState(0);
    const [tool, setTool] = useState(0);
    const [mouseDown, setMouseDown] = useState(false);



    const changeColor = (row, col) => {

        setBlankImage(prev => {

            const copy = [...prev];

            copy[row][col] = activeColor;

            return copy;

        });

    }


    const fill = (color) => {

        setBlankImage(prev => 
            prev.map((row, rowIndex) =>
                row.map((cell, colIndex) =>
                    cell === color ? activeColor : cell
                )
            )
        );

    }


    const section = (row, col) => {

        setBlankImage(prev => 
            prev.map((row, rowIndex) =>
                row.map((cell, colIndex) =>
                    rowIndex && colIndex ? activeColor : cell
                )
            )
        );

    }


    return (
        <div className = "screen">

            <div className='buttonRow'>
                <button onClick = {() => setActiveColor(0)} className={activeColor === 0 ? "buttonActive": "buttonNormal"}>red</button>
                <button onClick = {() => setActiveColor(1)} className={activeColor === 1 ? "buttonActive": "buttonNormal"}>orange</button>
                <button onClick = {() => setActiveColor(2)} className={activeColor === 2 ? "buttonActive": "buttonNormal"}>yellow</button>
                <button onClick = {() => setActiveColor(3)} className={activeColor === 3 ? "buttonActive": "buttonNormal"}>green</button>
                <button onClick = {() => setActiveColor(4)} className={activeColor === 4 ? "buttonActive": "buttonNormal"}>blue</button>
                <button onClick = {() => setActiveColor(-1)} className={activeColor === -1 ? "buttonActive": "buttonNormal"}>blank</button>
            </div>
             
            <div className='buttonRow'>

                <button onClick= {() => setTool(0)} className={tool === 0 ? "buttonActive": "buttonNormal"}> Pen </button>
                <button onClick = {() => setTool(1)} className={tool === 1 ? "buttonActive": "buttonNormal"}>Fill</button>
                <button onClick = {() => setTool(2)} className={tool === 2 ? "buttonActive": "buttonNormal"}>Section</button>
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
                            onMouseDown = {() => setMouseDown(true)}
                            onMouseUp = {() => setMouseDown(false)}
                            onMouseEnter={() => {

                                if (tool === 0 && mouseDown) {
                                    
                                    changeColor(rowIndex, colIndex);

                                }

                            }}
                            onClick={() => {

                                if (tool === 0) {

                                    changeColor(rowIndex, colIndex);

                                } else if (tool === 1) {

                                    fill(blankImage[rowIndex][colIndex]);

                                } else if (tool === 2){

                                    section(rowIndex, colIndex);

                                }

                            }}
                        ></div>
                    ))
                ))}
            </div>

            <div className='buttonRow'>
                <button className={tool === 1 ? "buttonActive": "buttonNormal"}>Save Image</button>
                <button className={tool === 1 ? "buttonActive": "buttonNormal"}>Delete Image</button>
            </div>

        </div>
    )
}

export default Homescreen
