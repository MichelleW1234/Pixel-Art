import {useState} from 'react';
import { Link } from 'react-router-dom';

import { usePixelArtImages } from "../providers/PixelArtImages/UsePixelArtImages.jsx";
import { useActiveImage } from '../providers/ActiveImage/UseActiveImage.jsx';

import "./Editingscreen.css";


const Editingscreen = () => {

    const {PixelArtImages, setPixelArtImages} = usePixelArtImages();
    const {ActiveImage, setActiveImage} = useActiveImage();

    const imageSize = 32;

    const [blankImage, setBlankImage] = useState(() => 
                                            ActiveImage in PixelArtImages 
                                                ? PixelArtImages[ActiveImage]["image"].map(row => [...row])
                                                :   Array.from({ length: imageSize }, () =>
                                                        Array.from({ length: imageSize }, () => -1)
                                                    )
                                        );
    const [title, setTitle] = useState(() => 
                                    ActiveImage in PixelArtImages 
                                    ? PixelArtImages[ActiveImage]["title"]
                                    : "Untitled"
                                );
    const [activeColor, setActiveColor] = useState(-1);
    const [tool, setTool] = useState(0);
    const [mouseDown, setMouseDown] = useState(false);
    const [scale, setScale] = useState(16);


    const save = () => {
                
        setPixelArtImages(prev => ({

            ...prev,
            [ActiveImage] : {
                
                "title": title,
                "image": blankImage

            }
            
        }));

        setActiveImage(-1);

    }


    const downloadImage = (scale) => {

        const canvas = document.createElement("canvas")
        canvas.width = imageSize * scale;
        canvas.height = imageSize * scale;
        const context = canvas.getContext("2d");
        context.imageSmoothingEnabled = false;

        const pallate = {

            [0] : "red",
            [1] : "orange",
            [2] : "yellow",
            [3] : "green",
            [4] : "blue",
            [5] : "purple",
            [6]: "black",
            [7] : "white"

        }

        for (let y = 0; y < imageSize; y++) {
            for (let x = 0; x < imageSize; x++) {

                if (blankImage[y][x] === -1){

                    continue;

                }

                context.fillStyle = pallate[blankImage[y][x]];
                context.fillRect(x * scale, y * scale, scale, scale);
                
            }
        }

        const url = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = url;
        link.download = title + ".png";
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

            <div className='pixelArtContainer'>
                <div className='pixelArtTools'>
                    <div className="pixelArtColorPallate">
                        <div className={activeColor === 0 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(0)} className="pixelArtColorPallateButton red">
                            </div>
                        </div>
                        
                        <div className={activeColor === 1 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(1)} className="pixelArtColorPallateButton orange">
                            </div>
                        </div>  

                        <div className={activeColor === 2 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(2)} className="pixelArtColorPallateButton yellow">
                            </div>
                        </div>

                        <div className={activeColor === 3 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(3)} className="pixelArtColorPallateButton green">
                            </div>
                        </div>

                        <div className={activeColor === 4 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(4)} className="pixelArtColorPallateButton blue">
                            </div>
                        </div>

                        <div className={activeColor === 5 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(5)} className="pixelArtColorPallateButton purple">
                            </div>
                        </div>

                        <div className={activeColor === 6 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(6)} className="pixelArtColorPallateButton black">
                            </div>
                        </div>

                        <div className={activeColor === 7 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(7)} className="pixelArtColorPallateButton white">
                            </div>
                        </div>

                        <div className={activeColor === -1 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                            <div onClick = {() => setActiveColor(-1)} className="pixelArtColorPallateButton blank">
                            </div>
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

                <div className='pixelArtTools'>
                    <textarea 
                        className="pixelArtTitle"
                        placeholder='Title goes here...'
                        value = {title}
                        onChange = {(e) => {

                            setTitle(e.target.value.slice(0, 100));

                        }}
                    />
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
                </div>
            </div>

            <div className='buttonRow'>
                <Link to = "/home" className="buttonNormal" onClick = {() => save()}>Save Changes</Link>
                <Link to = "/home" className="buttonNormal" onClick = {() => setActiveImage(-1)}>Cancel Changes</Link>

                <div className='dropDownContainer'>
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
                <button className="buttonNormal" onClick = {() => downloadImage(scale)}>Export png</button>
                </div>
            </div>

        </div>
    )
}

export default Editingscreen
