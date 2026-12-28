import {useState} from 'react';

import "./Homescreen.css";

const Homescreen = () => {

    const imageSize = 32;
    const [blankImage, setBlankImage] = useState(Array.from({ length: imageSize }, () => Array(imageSize).fill(-1)));
    const [activeColor, setActiveColor] = useState(-1);
    const [tool, setTool] = useState(0);
    const [mouseDown, setMouseDown] = useState(false);
    const [scale, setScale] = useState(16);


    const downloadCanvasAsPng = (scale) => {

        const canvas = document.createElement("canvas");        
        const ctx = canvas.getContext("2d");
        const palette = {
            [-1] : null,
            [0]: "red",
            [1]: "orange",
            [2]: "yellow",
            [3]: "green",
            [4]: "blue",
            [5]: "purple",
            [6] : "black",
            [7] : "white"
        }

        canvas.width = imageSize * scale;
        canvas.height = imageSize * scale;
        ctx.imageSmoothingEnabled = false;

        for (let y = 0; y < imageSize; y++) {
            for (let x = 0; x < imageSize; x++) {
                const color = palette[blankImage[y][x]];
                if (color === null){

                    continue;
                    
                } 
                ctx.fillStyle = color;
                ctx.fillRect(x * scale, y * scale, scale, scale);
            }
        }

        const url = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = url;
        link.download = "pixel-art.png";
        link.click();

    };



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

        if (sectionSize === Infinity){

            setBlankImage(prev => 
                prev.map((row, rowIndex) =>
                    row.map((cell, colIndex) =>
                        activeColor
                    )
                )
            );

        } else {

            let pointLeftWall = col - sectionSize;
            let pointRightWall = col + sectionSize;
            let pointTopWall = row - sectionSize;
            let pointBottomWall = row + sectionSize;
            
            if (pointLeftWall < 0){

                const difference = -pointLeftWall;
                pointLeftWall += difference;

            } else if (pointRightWall > 31){

                const difference = pointRightWall - 31;
                pointRightWall -= difference;

            }
            
            if (pointTopWall < 0){

                const difference = -pointTopWall;
                pointTopWall += difference;

            } else if (pointBottomWall > 31){

                const difference = pointBottomWall - 31;
                pointBottomWall -= difference;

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

    }


    return (
        <div className = "screen">

            <div className='pixelArtTools'>
                <div className="pixelArtColorPallate">
                    <div onClick = {() => setActiveColor(0)} className={activeColor === 0 ? "pixelArtColorPallateButtonActive red" : "pixelArtColorPallateButtonNormal red"}>
                        <h1>&#9679;</h1>
                    </div>
                    <div onClick = {() => setActiveColor(1)} className={activeColor === 1 ? "pixelArtColorPallateButtonActive orange" : "pixelArtColorPallateButtonNormal orange"}>
                        <h1>&#9679;</h1>
                    </div>
                    <div onClick = {() => setActiveColor(2)} className={activeColor === 2 ? "pixelArtColorPallateButtonActive yellow" : "pixelArtColorPallateButtonNormal yellow"}>
                        <h1>&#9679;</h1>
                    </div>
                    <div onClick = {() => setActiveColor(3)} className={activeColor === 3 ? "pixelArtColorPallateButtonActive green" : "pixelArtColorPallateButtonNormal green"}>
                        <h1>&#9679;</h1>
                    </div>
                    <div onClick = {() => setActiveColor(4)} className={activeColor === 4 ? "pixelArtColorPallateButtonActive blue" : "pixelArtColorPallateButtonNormal blue"}>
                        <h1>&#9679;</h1>
                    </div>
                    <div onClick = {() => setActiveColor(5)} className={activeColor === 5 ? "pixelArtColorPallateButtonActive purple" : "pixelArtColorPallateButtonNormal purple"}>
                        <h1>&#9679;</h1>
                    </div>
                    <div onClick = {() => setActiveColor(6)} className={activeColor === 6 ? "pixelArtColorPallateButtonActive black" : "pixelArtColorPallateButtonNormal black"}>
                        <h1>&#9679;</h1>
                    </div>
                   <div onClick = {() => setActiveColor(7)} className={activeColor === 7 ? "pixelArtColorPallateButtonActive white" : "pixelArtColorPallateButtonNormal white"}>
                        <h1>&#9679;</h1>
                    </div>
                    <div onClick = {() => setActiveColor(-1)} className={activeColor === -1 ? "pixelArtColorPallateButtonActive blank" : "pixelArtColorPallateButtonNormal blank"}>
                        <h1>&#9679;</h1>
                    </div>
                </div>
             
                <div className='pixelArtShaders'>
                    <div onClick= {() => setTool(0)} className={tool === 0 ? "pixelArtToolButtonActive": "pixelArtToolButtonNormal"}> 
                        <h1>&#9635;</h1> 
                    </div>
                    <div onClick = {() => setTool(1)} className={tool === 1 ? "pixelArtToolButtonActive": "pixelArtToolButtonNormal"}>
                        <h1>&#9705;</h1>
                    </div>
                    <div onClick = {() => setTool(5)} className={tool === 5 ? "pixelArtToolButtonActive": "pixelArtToolButtonNormal"}> 
                        <h1>&#9632;</h1> 
                    </div>
                    <div onClick = {() => setTool(2)} className={tool === 2 ? "pixelArtToolButtonActive": "pixelArtToolButtonNormal"}> 
                        <div className='dotRepresenter'>
                            <div className='item'></div>
                            <div className='item'></div>
                        </div>
                    </div>
                    <div onClick = {() => setTool(3)} className={tool === 3 ? "pixelArtToolButtonActive": "pixelArtToolButtonNormal"}> 
                        <div className='dotRepresenter'>
                            <div className='item'></div>
                            <div className='item'></div>
                            <div className='item'></div>
                            <div className='item'></div>
                        </div>
                    </div>
                    <div onClick = {() => setTool(4)} className={tool === 4 ? "pixelArtToolButtonActive": "pixelArtToolButtonNormal"}> 
                        <div className='dotRepresenter'>
                            <div className='item'></div>
                            <div className='item'></div>
                            <div className='item'></div>
                            <div className='item'></div>
                            <div className='item'></div>
                            <div className='item'></div>
                            <div className='item'></div>
                            <div className='item'></div>
                        </div>
                    </div>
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
                                : blankImage[rowIndex][colIndex] === 6
                                ? "pixelArtGridCell black" 
                                : blankImage[rowIndex][colIndex] === 7
                                ? "pixelArtGridCell white" 
                                : "pixelArtGridCell blank"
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

                                    section(rowIndex, colIndex, Infinity);

                                }

                            }}
                        ></div>
                    ))
                ))}
            </div>

            <div className='buttonRow'>
                <button className="buttonNormal">Save Changes</button>
                <button className="buttonNormal">Delete Changes</button>
                <select 
                    className="input"
                    value = {scale} 
                    onChange={(e) => setScale(Number(e.target.value))}
                >
                    <option value = {1}> x1 </option>
                    <option value = {4}> x4 </option>
                    <option value = {8}> x8 </option>
                    <option value = {16}> x16 </option>
                    <option value = {32}> x32 </option>
                </select>
                <button className="buttonNormal" onClick = {() => downloadCanvasAsPng(scale)}>Export png</button>
            </div>

        </div>
    )
}

export default Homescreen
