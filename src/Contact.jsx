import React from 'react'
import "./Contact.css"

const Contact = () => {
  return (
    <div className='C'>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg==" crossorigin="anonymous" referrerpolicy="no-referrer"></link>
      
      <div className='contact'>
        <h2>Contact Us</h2>
        <p><i class="fa-solid fa-location-dot"></i>123 College Street,Hyderabad</p>
        <p><i class="fa-solid fa-phone"></i>+91 9876543210</p>
        <p><i class="fa-solid fa-envelope"></i>info@mycollege.com</p>
      </div>
      <div className='form'>
      <form action="">
        <div className="input-row">
        <input type="text" placeholder='Your Name' />
        <input type="email" placeholder='Your Email' />
        </div>
        <textarea name="" id="" placeholder='Your Message' rows={2} cols={57}></textarea>
        <button  className='btn'>Send Message</button>
      </form>
      </div>
    </div>
  )
}

export default Contact