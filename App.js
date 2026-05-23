
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "./features/userSlice";
import "./App.css";

function App() {
  const { users, loading, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    let isMounted = true;
    if (isMounted) {
      dispatch(fetchUsers());
    }
    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  if (loading) {
    return (
      <div className="container">
        <div className="loader">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">Error: {error}</div>
        <button className="retry-btn" onClick={() => dispatch(fetchUsers())}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="title">Users from API</h1>
      <div className="user-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>@{user.username}</p>
            <p className="email">{user.email}</p>
            <p className="company">{user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App; 