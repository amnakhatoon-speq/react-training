import React, { useEffect, useState } from "react";

export default function DummyApi() {
  const [company, setCompany] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://fake-json-api.mock.beeceptor.com/companies",
        );

        const data = await response.json();
         console.log("API Data:", data);
        setCompany(data);
      } catch (error) {
        console.log(error);
      }
    };    
    fetchUsers();
  }, []);
  return (
    <div>
      <h1>Company List</h1>
      {company.map((companies) => (
        <div key={companies.id} style={{border: "1px solid gray", margin:"10px", padding:"10px"}}>
          <h3>{companies.name}</h3>
          <p>CEO: {companies.ceoName}</p>
          <p>Address: {companies.address}</p>
          <p>Zip: {companies.zip}</p>
          <p>Country: {companies.country}</p>


        </div>
        
      ))}
    </div>
  );
}
