import axios from "axios";

const imageApi = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const fetchImages = () => imageApi.get("/photos?_limit=20");
