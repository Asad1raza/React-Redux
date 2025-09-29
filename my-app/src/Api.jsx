import React, { useEffect, useState } from "react";
import "./Api.css";  

const Api = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="api-container">
      <h1>User Data</h1>
      {users.map((user) => (
        <div className="user-card" key={user.id}>
          <h3>
            {user.name} ({user.username})
          </h3>
          <p>Email: {user.email}</p>
          <p>City: {user.address.city}</p>
          <p>Street: {user.address.street}</p>
          <p>Suite: {user.address.suite}</p>
          <p>ZipCode: {user.address.zipcode}</p>
        </div>
      ))}
    </div>
  );
};

export default Api;
