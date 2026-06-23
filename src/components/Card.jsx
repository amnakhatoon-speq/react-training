import "./Card.css";

const Card =({title,subtitle, children,image, className = "", }) =>{
  return(
   <div  className="card">
   {image && ( 
    <img src={image} alt={title} className="card-image"/>
   )}
    <div className="card-content">
      {title && <h3 className="card-title">{title}</h3>}

      {subtitle && <h3 className="sub-title">{subtitle}</h3>}

      {children}

    </div>
   </div>
  )
}

export default Card;