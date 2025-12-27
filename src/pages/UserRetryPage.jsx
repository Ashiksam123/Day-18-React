import React, { useEffect, useState } from "react";
import { fetchUsers } from "../api/retryClient";

const UserRetryPage = () => {
  const [users, setUsers] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchUsers()
      .then((res) => setUsers(res.data))
      .catch(() => setErrorMsg("Request failed after retry"));
  }, []);

  if (errorMsg) return <p style={{ color: "red" }}>{errorMsg}</p>;

  return (
    <div>
      <h2>Users (Auto Retry Enabled)</h2>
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

export default UserRetryPage;
