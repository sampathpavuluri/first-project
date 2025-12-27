import React, { useState } from 'react'
import {Route, BrowserRouter as Router, Routes} from 'react-router-dom'
import Home from './Home.js'
import Signin from './Signin.js'
import Navbar from './Navbar.js'
import './App.css'
function App() {
  const [bgImage, setImage] = useState('/Images/Wallpaper3.jpg')

  const handleBackgroundImage = (image) => {
    setImage(image)
  }
  return (
    <div className='app-background' style={{backgroundImage: `url(${bgImage})`}}>
      <Router>
        <Navbar onNavClick={handleBackgroundImage}/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Signin' element={<Signin/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App