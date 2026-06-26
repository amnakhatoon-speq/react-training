
import React from 'react'
import Navbar from './Header'
import Footer from './Footer'
import ImageCard from './ImageCard'


export default function Layout({children}) {
  return (
   <>
   <Navbar/>
   <ImageCard/>
   <main>
    {children}
   </main>
   <Footer/>
   </>
  )
}
