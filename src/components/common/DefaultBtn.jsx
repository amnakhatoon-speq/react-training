
import Button from "./common/Button";

const DefaultBtn = ({value="Click Me", color="blue"}) =>{
  return(
      <button style={{backgroundColor: color, color: "white"}}>

        {value}

      </button>
  )

}

export default DefaultBtn;