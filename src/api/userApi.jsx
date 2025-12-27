import axios from "axios";

const userApi = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const fetchUsers = () => userApi.get("/users");
