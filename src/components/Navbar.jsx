import React from 'react'
import logo from '../img/logo.png';

function Navbar() {
  return (
    <div>
        <nav className='navbar'>
                <div className='logo'><img src={logo} alt="logo" /></div>
                <div>
                  <ul className='navlist'>
                    <li>Menu</li>
                    <li>Lovcation</li>
                    <li>About</li>
                    <li>Contects</li>
                  </ul>
                </div>
                <div><button className='loginbutton'>Login</button></div>
              </nav>
    </div>
  )
}

export default Navbar