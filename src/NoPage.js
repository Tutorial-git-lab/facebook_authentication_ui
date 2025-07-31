import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

function NoPage() {
  const Navigate = useNavigate();
  return (
    <div>
      <h1>Not Found 404</h1>
      <button onClick={() => Navigate("/login")}>Login</button>
    </div>
  );
}

export default NoPage;
