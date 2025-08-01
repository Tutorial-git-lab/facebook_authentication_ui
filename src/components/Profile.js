import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/profile", { withCredentials: true })
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        setUser(null);
      });
  }, []);

  const logout = () => {
    axios
      .get("http://localhost:5000/logout", { withCredentials: true })
      .then(() => (window.location.href = "/"));
  };

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-3">Fetching profile info...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid bg-light min-vh-100 d-flex justify-content-center align-items-center p-3">
      <div
        className="card shadow-sm border-0 p-4"
        style={{ maxWidth: "420px", width: "100%" }}
      >
        <div className="text-center mb-4">
          <img
            src={user.photos?.[0]?.value}
            alt="Profile"
            className="rounded-circle border"
            width="120"
            height="120"
          />
        </div>
        <h5 className="text-center mb-3">
          Welcome, <strong>{user.displayName}</strong>
        </h5>
        <button className="btn btn-danger w-100" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
