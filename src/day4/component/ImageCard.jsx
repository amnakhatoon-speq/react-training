

import React from 'react'

export default function ImageCard({children}) {

  const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and long battery life.",
  },
  {
    id: 2,
    title: "Smart Watch",
    description:
      "Track your fitness, heart rate, and daily activities with this smart watch.",
  },
  {
    id: 3,
    title: "Laptop Backpack",
    description:
      "Durable backpack with multiple compartments for laptops and accessories.",
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    description:
      "Portable speaker with powerful sound and wireless connectivity.",
  },
  {
    id: 5,
    title: "Gaming Mouse",
    description:
      "Ergonomic gaming mouse with customizable buttons and RGB lighting.",
  },
];
  return (
    <div style={{display:"flex", flexWrap:"wrap", gap:"20px"}}>
      {products.map((product)=>(
        <ProductCard
        key={product.id}
        title={product.title}
        description={product.description}
        />
      ))}
    </div>
  )
}


const ProductCard = ({title,description,buynow}) =>{
  return(
    <div>
      
        <div style={{backgroundColor:"pink", color:"black", width:"400px", height:"200px" ,padding:"15px", margin:"10px", borderRadius:"8px"}}>
          <h2>{title}</h2>
          <p>{description}</p>
          <button style={{backgroundColor:"blue", color:"white", padding:"5px", borderRadius:"8px"}}>Buy Now</button>
        </div>
      
    </div>
  )
}
