import axios from "axios";

const userService = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const removeUser = (userId) =>
  userService.delete(`/users/${userId}`);
