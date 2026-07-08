import React from "react";

function Products({ pname, price }) {
  return (
    <div>
      <h2 className="bg-amber-400 p-3">This is {pname} </h2>
      <h3>Price: ₹{price}</h3>
    </div>
  );
}

export default Products;

