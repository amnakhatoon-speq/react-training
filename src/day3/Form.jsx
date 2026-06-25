import React, { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    age: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted");
    console.log(formData);
    setFormData({
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      age: ""
    })
  };

  return (

   
    <div
      style={{
        maxWidth: "500px",
        backgroundColor: "wheat",
        margin: "auto",
        borderRadius: "10px",
        border: "1px solid yellow",
        padding: "20px",
      }}
    >

      <h1 style={{ textAlign: "center" }}>Form</h1>

      <form onSubmit={handleSubmit}>
        <label>
          First Name:
          <input
            type="text"
            placeholder="Enter first name"
            value={formData.firstname}
            onChange={(e) =>
              setFormData({
                ...formData,
                firstname: e.target.value,
              })
            }
          />
        </label>

        <div style={{ paddingTop: "10px" }}>
          <label>
            Last Name:
            <input
              type="text"
              placeholder="Enter last name"
              value={formData.lastname}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  lastname: e.target.value,
                })
              }
            />
          </label>
        </div>

        <div style={{ paddingTop: "10px" }}>
          <label>
            Email:
            <input
              type="text"
              placeholder="Enter email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
            />
          </label>
        </div>

        <div style={{ paddingTop: "10px" }}>
          <label>
            Email:
            <input
              type="text"
              placeholder="Enter password"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </label>
        </div>

        <div style={{ paddingTop: "10px" }}>
          <label>
            Age:
            <input
              type="number"
              placeholder="Enter age"
              value={formData.age}
              onChange={(e) =>
                setFormData({ ...formData, age: e.target.value })
              }
            />
          </label>
        </div>
        <button style={{backgroundColor:"orange", color:'black', padding:"5px", borderRadius:"5px", border:'non'}} type="submit">submit</button>
      </form>

      <p>First Name: {formData.firstname}</p>
      <p>Last Name: {formData.lastname}</p>
      <p>Email: {formData.email}</p>
      <p>Password: {formData.password}</p>
      <p>Age: {formData.age}</p>
    </div>
  );
}
