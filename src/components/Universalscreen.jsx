import {useState} from "react";

import Homescreen from "./ImagesScreen/Homescreen.jsx";
import Gifscreen from "./GifsScreen/Gifscreen.jsx";
import Trashscreen from "./TrashScreen/Trashscreen.jsx";

const Universalscreen = () => {

    const [tab, setTab] = useState(0);

  return (
    <div className="screen">

        <div className='buttonRow'>
            <button className={tab === 0 ? "buttonActive" : "buttonNormal"} onClick = {() => setTab(0)}> Images</button>
            <button className={tab === 1 ? "buttonActive" : "buttonNormal"} onClick = {() => setTab(1)}> Gifs</button>
            <button className={tab === 2 ? "buttonActive" : "buttonNormal"} onClick = {() => setTab(2)}> Trashbin </button>
        </div>

        {tab === 0 ? (
            
            <Homescreen/>
        
        ) : tab === 1 ? (

            <Gifscreen/>

        ) : (

            <Trashscreen/>
            
        )}
      
    </div>
  )

}

export default Universalscreen
