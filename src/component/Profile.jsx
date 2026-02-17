import React from 'react'
import { LuLinkedin , LuFacebook  } from "react-icons/lu";
import { ImWhatsapp } from "react-icons/im";
import { MdOutlineFilterVintage } from "react-icons/md";
function Profile() {
     const user = {
      Nom : 'Henoire',
      ImageUrl :'src/component/assets/profileuser.jpg',
      imageSize : 80,
      CircleImg : 80,
     };
  return (
   <>
     <div className='justify-center h-full align-center bg-slate-500 w-57 bg-gradient-to-r from-gray-500 to-bg-yellow-100 dark:from-blue-600 userP'>
        <img className='ImageDonne ' src={user.ImageUrl} alt={user.Nom} style={{width: user.imageSize , height: user.imageSize}}/>
        <h2 className='text-red-700'>{user.Nom}</h2>
        <div className='h-screen container-userP'>
          {/* Link  */}
          <ul>
            <li><LuLinkedin className='logo'/> Linkedin</li> 
            <li><LuFacebook className='logo'/> Facebook</li>
            <li><ImWhatsapp className='logo'/> Whatsapp</li>
            <li><LuLinkedin className='logo'/> Linkedin</li> 
            <li><LuFacebook className='logo'/> Facebook</li>
          </ul>
        </div>
        
     <div/>
   </div>
 </>
  )
}

export default Profile
