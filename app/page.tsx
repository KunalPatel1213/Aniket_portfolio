import React from 'react'
import Navbar from './Components/Navbar'
import Intro from './Components/Intro'
import About from './Components/About'
import Project from './Components/Project'
import Skills from './Components/Skills'
import Achievement from './Components/Achievement'
import Contect from './Components/Contect'

const page = () => {
  return (
    <div>
      <Navbar />
      <Intro />
      <About />
      <Skills />
      <Project />
      <Achievement />
      <Contect />
    </div>
  )
}

export default page
