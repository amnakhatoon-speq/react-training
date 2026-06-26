

import React from 'react'

export default function Navbar() {
  const links = [
   {
    name:"Home",
    path:"/"
   },
   {
    name:"About",
    path:"/about"
   },
   {
    name:"Contact",
    path:"/contact"
   }
  ]
  return (
    <nav style={{width:"100%", display:"flex", backgroundColor:"gray", color:"black",justifyContent:"center", padding:"10px 20px"}}>
     <ul style={{listStyle:"none" , display:"flex", gap:"20px", margin:0, padding:0}}>
       {links.map((item,index)=>(
        <li key={index}>{item.name}</li>
      ))}
     </ul>
    </nav>
  )
}
