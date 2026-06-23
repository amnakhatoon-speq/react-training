import React from "react";
import Button from "./common/Button";

export default function List() {
  return (
    <div >
      <h1>Props</h1>
      <Button value="Read More" color="blue" />
      <Button value="Delete" color="red" />
      <Button value="Save" color="green" />
    </div>
  );
}
