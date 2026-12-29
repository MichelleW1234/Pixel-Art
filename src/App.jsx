import {HashRouter, Routes, Route} from "react-router-dom";

import './App.css';
import Universalscreen from "./components/Universalscreen.jsx";

function App() {

  return (
    <HashRouter>
      {/*<ScrollToTop />*/}
      <Universalscreen/>
    </HashRouter>
  )
}

export default App
