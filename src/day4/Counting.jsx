import React, { useReducer } from "react";
import Card from "./Card";

const initialState = 0;

function reducer(state, action) {
  switch (action.type) {
    case "Increment":
      return state + 1;

    case "Decrement":
      return state - 1;

    default:
      return state;
  }
}

export default function Counting() {
  const [count, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h1>Value: {count}</h1>

      <button style={{margin:"5px", borderRadius:"5px", fontSize:"20px"}} onClick={() => dispatch({ type: "Increment" })}>Increment</button>
      <button style={{ backgroundColor: "green",margin:"5px", borderRadius:"5px", fontSize:"20px"}} onClick={() => dispatch({ type: "Decrement" })}>Decrement</button>


     <Card>
      <h3>Hello</h3>
      <p>Good Morning</p>
     </Card>
    </div>

    
  );
}
