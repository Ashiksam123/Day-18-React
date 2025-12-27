import React, { useEffect, useState } from "react";
import axios from "axios";
import { removeUser } from "../api/userService";

const UserManager = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUserData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setErrorMsg("Unable to load users");
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    try {
      await removeUser(id);
      setUserData((prev) => prev.filter((user) => user.id !== id));
    } catch {
      setErrorMsg("Failed to delete user");
    }
  };

  if (loading) return <p>Loading users...</p>;
  if (errorMsg) return <p style={{ color: "red" }}>{errorMsg}</p>;

  return (
    <div>
      <h2>User Management</h2>
      <ul>
        {userData.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
            <button
              onClick={() => handleDelete(user.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserManager;
