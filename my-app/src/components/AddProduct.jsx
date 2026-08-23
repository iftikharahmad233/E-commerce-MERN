import React, { useState } from "react";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState(false);

  const addproduct = async () => {

    console.warn(!name);
if(!name || !price || !category || !company )
{
    setError(true)
    return false;
}



    console.log(name, price, category, company);

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }

    const userId = user._id;

    try {
      let result = await fetch("http://localhost:5000/add-product", {
        method: "POST",
        body: JSON.stringify({
          name,
          price,
          category,
          company,
          userId,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      result = await result.json();

      console.log(result);

      if (result) {
        alert("Product added successfully");

        // Clear form
        setName("");
        setPrice("");
        setCategory("");
        setCompany("");
      }
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div className="add-product-container">
      <h1>Add Product</h1>

      <input
        type="text"
        placeholder="Enter product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {error && !name && <span className='invalid-input'>Enter valid name</span>}

      <input
        type="text"
        placeholder="Enter product price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      {error && !price && <span className='invalid-input'>Enter valid price</span>}

      <input
        type="text"
        placeholder="Enter product category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      {error && !category && <span className='invalid-input'>Enter valid category</span>}

      <input
        type="text"
        placeholder="Enter product company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      {error && !company && <span className='invalid-input'>Enter valid company</span>}

      <button onClick={addproduct}>
        Add Product
      </button>
    </div>
  );
};

export default AddProduct;