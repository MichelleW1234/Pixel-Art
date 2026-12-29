import {HashRouter, Routes, Route} from "react-router-dom";

import Homescreen from './components/Homescreen.jsx';
import Editingscreen from './components/Editingscreen.jsx';

import './App.css';

function App() {

  return (
    <HashRouter>
      {/*<ScrollToTop />*/}
      <Routes>
        <Route index element={<Homescreen/>}/>
          
        <Route path="/home" element={<Homescreen />}/>
        <Route path="/edit" element={<Editingscreen/>}/>

      </Routes>
    </HashRouter>
  )
}

export default App
