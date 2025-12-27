import React, { useEffect, useState } from "react";
import axios from "axios";
import { fetchUsersWithCancel } from "../api/apiService";

const UserFetcher = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const cancelSource = axios.CancelToken.source();

    fetchUsersWithCancel(cancelSource.token)
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        if (axios.isCancel(err)) {
          console.log("Request canceled:", err.message);
        } else {
          setError("Failed to fetch users");
        }
      });

    // 🔴 Cleanup function cancels request
    return () => {
      cancelSource.cancel("Component unmounted");
    };
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>User Data</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} – {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserFetcher;
