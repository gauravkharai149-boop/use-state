import { useState } from "react";

function App() {
  const [category, setCategory] = useState("All");

  const products = [
    { id: 1, name: "Laptop", category: "Electronics" },
    { id: 2, name: "T-shirt", category: "Clothing" },
    { id: 3, name: "Sneakers", category: "Shoes" },
    { id: 4, name: "Phone", category: "Electronics" }
  ];

  const filteredProducts =
      category==="ALL"
      ? products:products.filter((item)=> item.category===category);

  return (
    <div>
      <h1>Product Filter</h1>

      <button onClick={() => setCategory("All")}>All</button>
      <button onClick={() => setCategory("Electronics")}>Electronics</button>
      <button onClick={() => setCategory("Clothing")}>Clothing</button>
      <button onClick={() => setCategory("Shoes")}>Shoes</button>

      {filteredProducts.map((product)=>(
        <p key={product.id}>{product.name}</P>
      ))}
    </div>
  );
}

export default App;