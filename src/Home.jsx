import React from 'react'
import "./Home.css"



const Home = () => {
  return (
    <div>
        <nav id="x">
            <h3>Mycollege</h3>
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Services</a>
            <a href="">Contact</a>
        </nav>
        <section>
            <h1>Welcome to Our College</h1>
            <h4>Learn <span> . </span> Grow <span>.</span> Achieve</h4>
            <button className='button'>Explore More</button>

        </section>
    </div>
  )
}

export default Home