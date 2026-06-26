import { Link } from "react-router-dom";

export default function ProductCard({ id, title, image }) {
  return (
    
    <div  style={{
    width: "23%",
    border: "1px solid gray",
    padding: "10px",
  }} >
    
      <img src={image} alt={title} width="200" />
      

      <h2>{title}</h2>
      

     <Link to={`/Product/${id}`}>
        <button style={{backgroundColor:"orange" , color:"black", padding:"10px", borderRadius:"10px"}}>View Details</button>
      </Link>
    </div>
  );
}
