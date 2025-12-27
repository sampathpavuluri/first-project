import React from 'react'
import {Link} from 'react-router-dom'
function Navbar({onNavClick}) {
  return (
    <div>
        <nav>
            <div>
                <h3>Website</h3>
            </div>
            <div>
                <Link to='/' onClick={()=>onNavClick('Images/Wallpaper3.jpg')}>Home</Link>
                <Link to='/Signin' onClick={()=>onNavClick('Images/Wallpaper5.jpg')}>Signin</Link>
            </div>
        </nav>
    </div>
  )
}

export default Navbar