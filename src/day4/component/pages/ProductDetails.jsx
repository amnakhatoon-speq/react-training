import React from 'react'
import { useParams } from 'react-router-dom'
import datas from '../data'

export default function ProductDetails() {
  const {id} = useParams()

  const product = datas.find(
    (item) => item.id === Number(id)
  )
  if(!product){
    return <h2>Product Not Found</h2>
  }
  return (
    <div>
      <img
      src={product.image}
      alt={product.title}
      width={300}
      />

      <h1>{product.title}</h1>
      <p>{product.description}</p>
    </div>
  )
}
