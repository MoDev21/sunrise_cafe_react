import { useState } from 'react'

import './App.css'
import NavBar from './components/molecules/NavBar'
import CTAButton from './components/atoms/CTAButton'
import MenuItem from './components/molecules/MenuItem'
import TestamonialBlock from './components/molecules/TestamonialBlock'
import { HashRouter, Router, Route, Routes } from 'react-router-dom'
import Home from './components/pages/HomePage'
import Menu from './components/pages/MenuPage'
import About from './components/pages/AboutPage'
function App() {


  return (
    <>
      <HashRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/about' element={<About />} />
        </Routes>
      </HashRouter>
      

    </>
  )
}

export default App