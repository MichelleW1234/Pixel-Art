import {useState} from 'react';

import GIF from 'gif.js';

import { usePixelArtImages } from "../../../providers/PixelArtImages/UsePixelArtImages.jsx";

import "./Editingscreen.css";
import { useTrash } from '../../../providers/Trash/UseTrash.jsx';


const Editingscreen = ({activeImage, setActiveImage}) => {

    const {PixelArtImages, setPixelArtImages} = usePixelArtImages();
    const {Trash, setTrash} = useTrash();

    const imageSize = 32;

    const [frames, setFrames] = useState(() => 
                                            activeImage in PixelArtImages 
                                                ? PixelArtImages[activeImage]["image"].map(frame => frame.map(row => [...row]))
                                                :   [Array.from({ length: imageSize }, () =>
                                                        Array.from({ length: imageSize }, () => -1)
                                                    )]
                                        );
    const [title, setTitle] = useState(() => 
                                    activeImage in PixelArtImages 
                                    ? PixelArtImages[activeImage]["title"]
                                    : "Untitled"
                                );
    const [activeFrame, setActiveFrame] = useState(0);
    const [activeColor, setActiveColor] = useState(-1);
    const [tool, setTool] = useState(0);
    const [mouseDown, setMouseDown] = useState(false);
    const [scale, setScale] = useState(16);



    const addFrame = () => {

        const nextIndex = frames.length;

        setFrames(prev => [...prev, Array.from({ length: imageSize }, () => Array.from({ length: imageSize }, () => -1))]);
        setActiveFrame(nextIndex);

    }


    const save = () => {
                
        setPixelArtImages(prev => ({

            ...prev,
            [activeImage] : {
                
                "title": title,
                "image": frames,
                "saved": Date.now()

            }
            
        }));

        setActiveImage(-1);

    }


    const canvasConversionHelper = (imageArray) => {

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
            [5] : "pink",
            [6] : "purple",
            [7]: "brown",
            [8]: "black",
            [9] : "white"

        }

        for (let y = 0; y < imageSize; y++) {
            for (let x = 0; x < imageSize; x++) {

                if (imageArray[y][x] === -1){

                    continue;

                }

                context.fillStyle = pallate[imageArray[y][x]];
                context.fillRect(x * scale, y * scale, scale, scale);
                
            }
        }

        return canvas;

    }

    const downloadImage = () => {

        const canvas = canvasConversionHelper(frames[0]);
        const url = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = url;
        link.download = title + ".png";
        link.click();

    };

    
    const createGif = () => {
    
        const gif = new GIF({
            workers: 2,
            quality: 10,
            workerScript: '/gif.worker.js'
        });
    
    
        for (let i = 0; i<frames.length; i++){
    
          const canvas = canvasConversionHelper(frames[i]);
          gif.addFrame(canvas, { delay: 200 });
    
        }
      
        gif.on('finished', blob => {
    
          const url = URL.createObjectURL(blob);
    
          const link = document.createElement('a');
          link.href = url;
          link.download = title + '.gif';
          link.click();
    
          URL.revokeObjectURL(url);
    
        });
    
        gif.render();
      }
    



    const changeColor = (row, col) => {

        setFrames(prev => {

            const copy = [...prev];
            copy[activeFrame] = copy[activeFrame].map(row => [...row]);
            copy[activeFrame][row][col] = activeColor;
            return copy;

        });

    }


    const fill = (color) => {

        setFrames(prev =>
            prev.map((frame, index) =>
                index === activeFrame ? (

                    frame.map(row =>
                        row.map(cell =>
                            cell === color ? activeColor : cell
                        )
                    )

                ) : (

                    frame

                )
        ));

    }


    const section = (row, col, sectionSize) => {

        if (sectionSize === Infinity){

            setFrames(prev =>
                prev.map((frame, index) =>
                    index === activeFrame ? (

                        frame.map(row =>
                            row.map(cell => activeColor)
                        )

                    ) : (

                        frame

                    )
            ));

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

            setFrames(prev =>
                prev.map((frame, index) =>
                    index === activeFrame ? (

                        frame.map((row, rowIndex) =>
                            row.map((cell, colIndex) =>
                                (rowIndex >= pointTopWall && rowIndex <= pointBottomWall) &&
                                (colIndex >= pointLeftWall && colIndex <= pointRightWall) 
                                ? activeColor : cell
                            )
                        )

                    ) : (

                        frame

                    )
            ));

        }

    }


    return (
        <div className = "floatingFlag">

            <div className='pixelArtOverallContainer'>
                <textarea 
                    className="pixelArtTitle"
                    placeholder='Title goes here...'
                    value = {title}
                    onChange = {(e) => {

                        setTitle(e.target.value.slice(0, 100));

                    }}
                />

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
                                <div onClick = {() => setActiveColor(5)} className="pixelArtColorPallateButton pink">
                                </div>
                            </div>

                            <div className={activeColor === 6 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                                <div onClick = {() => setActiveColor(6)} className="pixelArtColorPallateButton purple">
                                </div>
                            </div>

                            <div className={activeColor === 7 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                                <div onClick = {() => setActiveColor(7)} className="pixelArtColorPallateButton brown">
                                </div>
                            </div>

                            <div className={activeColor === 8 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                                <div onClick = {() => setActiveColor(8)} className="pixelArtColorPallateButton black">
                                </div>
                            </div>

                            <div className={activeColor === 9 ? "pixelArtToolButtonOuterContainerActive" : 'pixelArtToolButtonOuterContainerNormal'}>
                                <div onClick = {() => setActiveColor(9)} className="pixelArtColorPallateButton white">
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

                    <div className="pixelArtGrid">
                        {frames[activeFrame].map((row, rowIndex) => (
                            row.map((value, colIndex) => (
                                <div key={rowIndex + " + " + colIndex} 
                                    className={
                                            frames[activeFrame][rowIndex][colIndex] === 0
                                        ? "pixelArtGridCell red"
                                        :  frames[activeFrame][rowIndex][colIndex] === 1
                                        ? "pixelArtGridCell orange"
                                        :  frames[activeFrame][rowIndex][colIndex] === 2
                                        ? "pixelArtGridCell yellow"
                                        :  frames[activeFrame][rowIndex][colIndex] === 3
                                        ? "pixelArtGridCell green"
                                        :  frames[activeFrame][rowIndex][colIndex] === 4
                                        ? "pixelArtGridCell blue"
                                        :  frames[activeFrame][rowIndex][colIndex] === 5
                                        ? "pixelArtGridCell pink"
                                        : frames[activeFrame][rowIndex][colIndex] === 6
                                        ? "pixelArtGridCell purple"
                                        :  frames[activeFrame][rowIndex][colIndex] === 7
                                        ? "pixelArtGridCell brown" 
                                        :  frames[activeFrame][rowIndex][colIndex] === 8
                                        ? "pixelArtGridCell black" 
                                        :  frames[activeFrame][rowIndex][colIndex] === 9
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

                                            fill(frames[activeFrame][rowIndex][colIndex]);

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
                            
                    <div className="pixelArtColorPallate">
                        <div className="otherTools">

                            {activeFrame === 0 ? (

                                <button className="buttonInactive"> Delete Frame </button>

                            ) : (

                                <button
                                className="buttonNormal" 
                                onClick = {() => {
                                    
                                    setFrames(prev => {

                                        const updated = [...prev];
                                        updated.splice(activeFrame, 1);
                                        return updated;   

                                    });

                                    setActiveFrame(prev => prev - 1);

                                
                                }}
                                > Delete Frame</button>

                            )}

                            <button className="buttonNormal" onClick = {() => {

                                setFrames(prev => {

                                    const updated = [...prev];
                                    updated.splice(activeFrame + 1, 0, updated[activeFrame]);
                                    return updated;

                                });

                                setActiveFrame(prev => prev + 1);

                            }}> Duplicate Frame </button>

                            {activeFrame < frames.length - 1 ? (

                                <button className="buttonNormal" onClick = {() => {

                                    setFrames(prev => {

                                        const updated = [...prev];
                                        const temp = updated[activeFrame];
                                        updated[activeFrame] = updated[activeFrame+1];
                                        updated[activeFrame+1] = temp;
                                        return updated;

                                    });

                                    setActiveFrame(prev => prev + 1);

                                }}> Swap Frame with Next </button>

                            ) : (

                                <button className="buttonInactive"> Swap Frame with Next </button>

                            )}

                        </div>
                    </div>
                </div>

                <div className='framesContainer'>

                    <div className='framesInnerContainer'>

                        {frames.map((frame, index) => (

                            <div 
                                key={index} 
                                className= {activeFrame === index ? "framesImageSelected" : "framesImageNonselected"}
                                onClick = {() => setActiveFrame(index)}
                            >

                                <div className="selectionImage">

                                    {frames[index].map((row, rowIndex) => (
                                        row.map((value, colIndex) => (

                                            <div key={rowIndex + " + " + colIndex} 
                                                className={
                                                    frames[index][rowIndex][colIndex] === 0
                                                    ? "selectionImageCell red"
                                                    :  frames[index][rowIndex][colIndex] === 1
                                                    ? "selectionImageCell orange"
                                                    :  frames[index][rowIndex][colIndex] === 2
                                                    ? "selectionImageCell yellow"
                                                    :  frames[index][rowIndex][colIndex] === 3
                                                    ? "selectionImageCell green"
                                                    :  frames[index][rowIndex][colIndex] === 4
                                                    ? "selectionImageCell blue"
                                                    :  frames[index][rowIndex][colIndex] === 5
                                                    ? "selectionImageCell pink"
                                                    :  frames[index][rowIndex][colIndex] === 6
                                                    ? "selectionImageCell purple"
                                                    :  frames[index][rowIndex][colIndex] === 7
                                                    ? "selectionImageCell brown"
                                                    :  frames[index][rowIndex][colIndex] === 8
                                                    ? "selectionImageCell black"
                                                    :  frames[index][rowIndex][colIndex] === 9
                                                    ? "selectionImageCell white"
                                                    : "selectionImageCell blank"
                                                }
                                            ></div>
                                            
                                        ))

                                    ))}

                                </div>
                            </div>
                                                            
                        ))}

                        {frames.length < 2 ? (

                            <div className = "framesImageNonselected">
                                <div className="emptySpaceFrame"></div>
                            </div>

                        ) : (

                            null

                        )}
                    </div>
                    <button className="buttonNormal" onClick = {() => addFrame()}> + </button>
                </div>
            </div>

            <div className='editingButtonRow'>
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

                    {frames.length > 1 ? (

                        <button className="buttonNormal" onClick = {() => createGif()}>Export Image</button>

                    ) : (

                        <button className="buttonNormal" onClick = {() => downloadImage()}>Export Image</button>

                    )}

                </div>
                <div className='dropDownContainer'>

                    <button className='buttonNormal' onClick = {() => {

                                                                    setTrash(prev => ({
                                                                        ...prev,
                                                                        [activeImage]: activeImage in PixelArtImages 
                                                                                    ?   {
                                                                                            "title": PixelArtImages[activeImage]["title"],
                                                                                            "image": PixelArtImages[activeImage]["image"],
                                                                                            "saved": -1
                                                                                        
                                                                                        }
                                                                                    :   {
                                                                                            "title": title,
                                                                                            "image": frames,
                                                                                            "saved": -1
                                                                                        }
                                                                    }));

                                                                    if (activeImage in PixelArtImages){

                                                                        setPixelArtImages(prev => {

                                                                            const updated = { ...prev };
                                                                            delete updated[activeImage];
                                                                            return updated;

                                                                        });

                                                                    }

                                                                    setActiveImage(-1);

                                                                }}> 
                        Delete Image 
                    </button>
                    <button className="buttonNormal" onClick = {() => setActiveImage(-1)}>Cancel Changes</button>
                    <button className="buttonNormal" onClick = {() => save()}>Save Changes</button>
                </div>
            </div>

        </div>
    )
}

export default Editingscreen
