import axios from "axios";

const retryClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
});

// 🔁 Retry configuration
retryClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;

    // Retry only once
    config.__retryCount = config.__retryCount || 0;

    if (config.__retryCount >= 1) {
      return Promise.reject(error);
    }

    // Retry only on network error or 5xx status
    if (!error.response || error.response.status >= 500) {
      config.__retryCount += 1;
      console.log("Retrying request...");
      return retryClient(config);
    }

    return Promise.reject(error);
  }
);

export const fetchUsers = () => retryClient.get("/users");
