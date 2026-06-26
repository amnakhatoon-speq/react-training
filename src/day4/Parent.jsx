

import React from 'react'
import Child from './Child'

export default function Parent() {
  const username = "Amna"
  return (
    <div>
      <h3>Parent Component</h3>
      <Child username={username}/>
    </div>
  )
}
