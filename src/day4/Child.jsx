
import React from 'react'
import GrandChild from './GrandChild'

export default function Child({username}) {
  return (
    <div>
      <h3>Child Component</h3>
      <GrandChild username={username}/>
    </div>
  )
}
