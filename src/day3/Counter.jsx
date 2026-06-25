import { useEffect, useRef, useState } from "react";
import TodoApp from "./TodoApp";
import Form from "./Form";
import DummyApi from "./DummyApi";

const Counter = () =>{

  const [count, setCount] = useState(0);
  const [firstName, setFirstName] = useState("");
    const [age, setAge] = useState(20)
    const ageAsNumber = Number(age)

    const inputRef = useRef()
      const showvalue = () =>{
        alert(inputRef.current.value)
      }
        
      useEffect(()=>{
       console.log("Component Mounted");
       
      },[])

      useEffect(()=>{
        console.log("Count Changed:",count);
        
      },[count])

  //  const increase = () =>{
  //   setCount (count+1)
  // }

  // const decrease = () =>{
  //   setCount(count-1)
  // }

 
  return(
  <div >
    <p>Welcome React</p>
    <h1 >Today Task </h1>
   <h1>{count}</h1>
   <button onClick={() =>setCount(count+1)}>+</button>
   <button onClick={() => setCount(count-1)}>-</button>

    <div>
       <label>
        First Name :
        <input
          type="text"
          value={firstName}
          placeholder="Enter First Name"
          onChange={(e) => setFirstName(e.target.value)}
        />
      </label>
     </div>

      <div>
        <label>Age : 
        <input type="number" 
        value={age}
        placeholder="Enter age"
        onChange={(e) => setAge(e.target.value)}
        />
      </label>
      <button  onClick={() =>setAge(ageAsNumber+10)}>Add 10 year</button>
      </div>

       
      {firstName !== "" && <p>Your name is {firstName} </p>}

      {age > 0 && <p>Your age is {age}</p>}

      <div>
        <input type="text" placeholder="enter value" ref={inputRef} />
        <button onClick={showvalue}>show value</button>
      </div>

   <TodoApp/>

   <Form/>

   <DummyApi/>
  </div>
  )
}

export default Counter;