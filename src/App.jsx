import { useState } from 'react'
import Nav from './nav.jsx'
import Home from './home.jsx'
import About from './about.jsx'
import Skill from './skiils.jsx'
import Project from './project.jsx'
import Education from './education.jsx'
import Contact from './contact.jsx'

function App() {

  return (
    <>
     <Nav />
     <Home />
     <About />
     <Skill />
     <Project />
     <Education />
     <Contact />
    </>
  )
}

export default App
