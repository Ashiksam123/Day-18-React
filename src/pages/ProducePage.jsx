import React, { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../api/produceApi";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    getProducts().then((res) => setProducts(res.data.slice(0, 5)));
  }, []);

  const createProduct = async () => {
    const res = await addProduct({ title });
    setProducts([...products, res.data]);
    setTitle("");
  };

  const editProduct = async (id) => {
    const res = await updateProduct(id, { title: "Updated Product" });
    setProducts(
      products.map((p) => (p.id === id ? res.data : p))
    );
  };

  const removeProduct = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2>Product CRUD App</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Product name"
      />
      <button onClick={createProduct}>Add</button>

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.title}
            <button onClick={() => editProduct(product.id)}>
              Edit
            </button>
            <button onClick={() => removeProduct(product.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductPage;
