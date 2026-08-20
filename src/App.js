import React from "react"; 
function ProductList() { 
  const products = [ 
    { 
      id: 1, 
      productName: "Laptop", 
      price: 55000 
    }, 
    { 
      id: 2, 
      productName: "Mobile", 
      price: 18000 
    }, 
    { 
      id: 3, 
      productName: "Headphones", 
      price: 2500 
    }, 
    { 
      id: 4, 
      productName: "Keyboard", 
      price: 1200 
    } 
  ]; 
  return ( 
    <div align="center"> 
      <h2>Product List</h2> 
 
      {products.map((item) => ( 
        <div key={item.id}> 
          <h3>{item.productName}</h3> 
          <p>Price: ₹{item.price}</p> 
          <hr /> 
        </div> 
      ))} 
    </div> 
  ); 
} 
export default ProductList;