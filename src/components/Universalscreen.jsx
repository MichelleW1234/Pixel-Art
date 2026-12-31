import {useState} from "react";

import Homescreen from "./ImagesScreen/Homescreen.jsx";
import Trashscreen from "./TrashScreen/Trashscreen.jsx";

const Universalscreen = () => {

    const [tab, setTab] = useState(0);

  return (
    <div className="screen">

        <div className='buttonRow'>
            <button className={tab === 0 ? "buttonActive" : "buttonNormal"} onClick = {() => setTab(0)}> Images</button>
            <button className={tab === 1 ? "buttonActive" : "buttonNormal"} onClick = {() => setTab(1)}> Trashbin </button>
        </div>

        {tab === 0 ? (
            
            <Homescreen/>
        
        ) : (

            <Trashscreen/>

        )}
      
    </div>
  )

}

export default Universalscreen
