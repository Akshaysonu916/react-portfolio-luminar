import React from 'react'
import NavbarCom from './componets/NavbarCom'
import Home from './componets/Home'
import About from './componets/About'
import Contact from './componets/Contact'
import Projects from './componets/Projects'
import Skills from './componets/Skills'
import './bootstrap.min.css'

function App() {
  return (
    <>
    <NavbarCom/>
    <Home/>
    <About/>
    <Skills/>
    <Projects/>
    <Contact/>
    </>
  )
}

export default App