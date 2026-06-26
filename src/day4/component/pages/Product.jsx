
import React from 'react'
import datas from '../data'
import ProductCard from '../ProductCard'

export default function Products() {
  return (
    <div style={{display:"flex", flexWrap:"wrap", gap:"20px"}}>
      {datas.map((product)=>(
        <ProductCard
        id={product.id}
        title={product.title}
        image={product.image}
        description={product.description}
        />
      ))}
    </div>
  )
}
