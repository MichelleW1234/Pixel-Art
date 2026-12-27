import {useState} from 'react';

import "./Homescreen.css";

const Homescreen = () => {

    const [blankImage, setBlankImage] = useState(Array.from({ length: 32 }, () => Array(32).fill(-1)));
    const [activeColor, setActiveColor] = useState(-1);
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


    const section = (row, col, sectionSize) => {

        let pointLeftWall = col - sectionSize;
        let pointRightWall = col + sectionSize;
        let pointTopWall = row - sectionSize;
        let pointBottomWall = row + sectionSize;
        
        if (pointLeftWall < 0){

            const difference = -pointLeftWall;
            pointLeftWall += difference;
            pointRightWall += difference;

        } else if (pointRightWall > 31){

            const difference = pointRightWall - 31;
            pointRightWall -= difference;
            pointLeftWall -= difference;

        }
         
        if (pointTopWall < 0){

            const difference = -pointTopWall;
            pointTopWall += difference;
            pointBottomWall += difference;

        } else if (pointBottomWall > 31){

            const difference = pointBottomWall - 31;
            pointBottomWall -= difference;
            pointTopWall -= difference;

        }

        setBlankImage(prev => 
            prev.map((row, rowIndex) =>
                row.map((cell, colIndex) =>
                    (rowIndex >= pointTopWall && rowIndex <= pointBottomWall) &&
                    (colIndex >= pointLeftWall && colIndex <= pointRightWall) 
                    ? activeColor : cell
                )
            )
        );

    }


    return (
        <div className = "screen">

            <div className='pixelArtTools'>
                <div className="pixelArtColorPallate">
                    <div onClick = {() => setActiveColor(0)} className="pixelArtColorPallateButton red">
                        {activeColor === 0 ? (
                            
                            <h1>{`\u270E`}</h1>

                        ) : (

                            null

                        )}
                    </div>
                    <div onClick = {() => setActiveColor(1)} className="pixelArtColorPallateButton orange">
                        {activeColor === 1 ? (
                            
                            <h1>{`\u270E`}</h1>

                        ) : (

                            null

                        )}
                    </div>
                    <div onClick = {() => setActiveColor(2)} className="pixelArtColorPallateButton yellow">
                        {activeColor === 2 ? (
                            
                            <h1>{`\u270E`}</h1>

                        ) : (

                            null

                        )}
                    </div>
                    <div onClick = {() => setActiveColor(3)} className="pixelArtColorPallateButton green">
                        {activeColor === 3 ? (
                            
                            <h1>{`\u270E`}</h1>

                        ) : (

                            null

                        )}
                    </div>
                    <div onClick = {() => setActiveColor(4)} className="pixelArtColorPallateButton blue">
                        {activeColor === 4 ? (
                            
                            <h1>{`\u270E`}</h1>

                        ) : (

                            null

                        )}
                    </div>
                    <div onClick = {() => setActiveColor(5)} className="pixelArtColorPallateButton purple">
                        {activeColor === 5 ? (
                            
                            <h1>{`\u270E`}</h1>

                        ) : (

                            null

                        )}
                    </div>
                    <div onClick = {() => setActiveColor(-1)} className="pixelArtColorPallateButton white">
                        {activeColor === -1 ? (
                            
                            <h1>{`\u270E`}</h1>

                        ) : (

                            null

                        )}
                    </div>
                </div>
             
                <div className='pixelArtShaders'>
                    <div onClick= {() => setTool(0)} className={tool === 0 ? "buttonActive": "buttonNormal"}> {'\u2712'} </div>
                    <div onClick = {() => setTool(1)} className={tool === 1 ? "buttonActive": "buttonNormal"}>{'\u25CF'}</div>
                    <div onClick = {() => setTool(2)} className={tool === 2 ? "buttonActive": "buttonNormal"}> 2x2 </div>
                    <div onClick = {() => setTool(3)} className={tool === 3 ? "buttonActive": "buttonNormal"}> 4x4 </div>
                    <div onClick = {() => setTool(4)} className={tool === 4 ? "buttonActive": "buttonNormal"}> 8x8 </div>
                    <div onClick = {() => setTool(5)} className={tool === 5 ? "buttonActive": "buttonNormal"}> 32x32 </div>
                </div>
            </div>

            <div className="pixelArtGrid">
                {blankImage.map((row, rowIndex) => (
                    row.map((value, colIndex) => (
                        <div key={rowIndex + " + " + colIndex} 
                            className={
                                blankImage[rowIndex][colIndex] === 0
                                ? "pixelArtGridCell red"
                                : blankImage[rowIndex][colIndex] === 1
                                ? "pixelArtGridCell orange"
                                : blankImage[rowIndex][colIndex] === 2
                                ? "pixelArtGridCell yellow"
                                : blankImage[rowIndex][colIndex] === 3
                                ? "pixelArtGridCell green"
                                : blankImage[rowIndex][colIndex] === 4
                                ? "pixelArtGridCell blue"
                                : blankImage[rowIndex][colIndex] === 5
                                ? "pixelArtGridCell purple"
                                : "pixelArtGridCell white"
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

                                    section(rowIndex, colIndex, 2);

                                } else if (tool === 3){

                                    section(rowIndex, colIndex, 4);

                                } else if (tool === 4){

                                    section(rowIndex, colIndex, 8);

                                } else if (tool === 5){

                                    section(rowIndex, colIndex, 32);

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
