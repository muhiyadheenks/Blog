import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Createblog from './Pages/Createblog';
import Detailsblog from './Pages/Detailsblog';
import Listblog from './Pages/Listblog';
import Errorpage from "./Pages/Errorpage";
import "./App.css"
function App() {

  return (
    <BrowserRouter>
      <Routes className='style'>
        <Route path="/" element={<Createblog />}></Route>
        <Route path='listblog' element={<Listblog />}></Route>
        <Route path='detailsblog' element={<Detailsblog />}></Route>
        <Route path='*' element={<Errorpage />}></Route>
      </Routes>
    </BrowserRouter>

  )
}

export default App
