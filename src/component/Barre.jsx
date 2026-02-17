import React from 'react'
import { IoMdHome } from "react-icons/io";
function Barre() {
  return (
     <div className="p-2 menu">
          <div className=' ContaiB text-black-50'>
        <a href="#"><IoMdHome className='home'/>Home</a>
       <div className="main-menu " >
       
          <ul>
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a className="btn btn-dark" href="#"> <i className="fas fa-user"></i> Log In</a>
            </li>
          </ul>
        </div>
    </div>
     </div>
  )
}

export default Barre
