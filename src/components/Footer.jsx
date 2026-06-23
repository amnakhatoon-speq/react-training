import Card from "./Card";
import Button from "./common/Button";
import "./Footer.css";

const Footer = () => {
  const btn = "Click Me";
  const year = 2026;
  const links = ["Home", "About", "Contact"];
  const isLoding = true;
  const age = 28;
  const darkMode = true;

 const features = [
   "Free Shipping", 
   "1 Year Warranty", 
   "Easy Returns", 
   "24/7 Support", 
  ];

  let message;

  if (darkMode) {
    message = "Dark Mode Enabled";
  } else {
    message = "Light Mode Enabled";
  }
  return (
    <div>
      <h2 className="head">Footer Section</h2>
      <p>This is the footer description.</p>

      <button>{btn}</button>

      <p>Current Year: {year}</p>

      <ul>
        {links.map((link, index) => (
          <li key={index}>{link}</li>
        ))}
      </ul>

      <button>{isLoding ? "Loding..." : "Submit"}</button>

      <h2>{age >= 18 ? "Adult" : "Minor"}</h2>

      <h2>{message}</h2>

      <Button value="Read More" color="blue" />

      <h3 className="feature-title">Features</h3>

<ul className="feature-list">
 {features.map((item,index)=>(
  <li key={index}  className="feature-item">{item}</li>
 ))}
</ul>

      <div>
        <h1 style={{ color: "green", fontSize: "30px", textAlign: "center" }}>
          image Gallery
        </h1>

        <div style={{ display: "flex" }}>
          <Card
            title={"MacBook Pro"}
            subtitle={"M4 Pro Chip"}
            image={"https://picsum.photos/400/250"}
          >
            <Button value={"Add Item"} color={"green"} />
          </Card>

          <Card
            title={"iPhone 16 Pro"}
            subtitle={"A18 Pro Chip"}
            image={"https://picsum.photos/400/250?1"}
          >
            <Button value={"Add Item"} color={"green"} />
          </Card>

          <Card
            title={"Tablet Samsung"}
            subtitle={"A20 Pro Chip"}
            image={"https://picsum.photos/400/250?1"}
          >
            <Button value={"Add Item"} color={"green"} />
          </Card>

          <Card
            title={"Hp Laptop"}
            subtitle={"M2 Pro Chip"}
            image={"https://picsum.photos/400/250"}
          >
            <Button value={"Add Item"} color={"green"} />
          </Card>
        </div>

        
      </div>

      
    </div>

    
  );
};

export default Footer;
