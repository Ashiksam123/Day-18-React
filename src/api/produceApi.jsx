import axios from "axios";

const productApi = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getProducts = () => productApi.get("/posts");
export const addProduct = (data) => productApi.post("/posts", data);
export const updateProduct = (id, data) =>
  productApi.put(`/posts/${id}`, data);
export const deleteProduct = (id) =>
  productApi.delete(`/posts/${id}`);
