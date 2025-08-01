import React, { useEffect, useState } from "react";
import axios from "axios";
import { getToken, removeToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const Protected = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const fetchProtectedData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/protected", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Access denied");
      removeToken();
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchProtectedData();
  }, []);

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-dark text-white text-center">
              <h4>Protected Page</h4>
            </div>
            <div className="card-body text-center">
              <div className="alert alert-info" role="alert">
                {message}
              </div>
              <button onClick={handleLogout} className="btn btn-danger mt-3">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Protected;
