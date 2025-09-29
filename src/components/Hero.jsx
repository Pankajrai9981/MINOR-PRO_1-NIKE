import React from 'react'
import shoes from '../img/shoes.png'

function Hero() {
  return (
    <main  className='hero'>
        <div className='hero-content'>
            <h1>YOUR FEET DESERVE THE BEST</h1>
            <p>Step into comfort and style with footwear designed to support every move. Because when your feet feel good, you feel unstoppable</p>
            <div className='hero-button'>
                <button className='ShopButton'>Shop Now</button>
                <button className='CategoryButton'>Category</button>
            </div>
            </div>
        <div className='hero-img'><img src={shoes} alt="shoeImg" /></div>

    </main>
  )
}

export default Hero