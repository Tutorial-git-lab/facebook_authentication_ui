import {
  BrowserRouter,
  Route,
  Routes,
  Link,
  useLocation,
  Navigate,
} from "react-router-dom";
import Header from "./Header";
import Dashboard from "./Dashboard";
import User from "./components/User";
import Role from "./components/Role";
import UserRole from "./components/UserRole";
import Customer from "./components/Customer";
// import GoogleLogin from "./components/GoogleLogin";
import NoPage from "./NoPage";
import Login from "./components/Login";
import Register from "./components/Register";
import Protected from "./components/Protected";
import Home from "./components/Home";
import Profile from "./components/Profile";
// import { GoogleOAuthProvider } from "@react-oauth/google";
function Sidebar() {
  const location = useLocation();

  return (
    <div className="bg-dark text-light vh-100" style={{ width: "250px" }}>
      <div className="p-3">
        {/* <h4 className="mb-4"><i className="bi bi-grid-fill me-2"></i>Navigation</h4> */}
        <ul className="nav nav-pills flex-column gap-2">
          <li className="nav-item">
            <Link
              to="/home"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/home" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-speedometer2 me-2"></i> Facebook Login{" "}
              <span className="badge bg-primary ms-auto">New</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/profile"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/profile" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-speedometer2 me-2"></i> Profile{" "}
              <span className="badge bg-primary ms-auto">New</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/dashboard"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/dashboard" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-speedometer2 me-2"></i> Dashboard{" "}
              <span className="badge bg-primary ms-auto">New</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/role"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/role" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-building me-2"></i> Add Role{" "}
              <span className="badge bg-success ms-auto">Hot</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/user"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/user" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-house-fill me-2"></i> Add User{" "}
              <span className="badge bg-warning text-dark ms-auto">
                Updated
              </span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/userRole"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/userRole" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-house-fill me-2"></i> Add UserRole{" "}
              <span className="badge bg-warning text-dark ms-auto">
                Updated
              </span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/customer"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/customer" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-house-fill me-2"></i> Add Customer{" "}
              <span className="badge bg-warning text-dark ms-auto">
                Updated
              </span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/register"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/register" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-house-fill me-2"></i> Register{" "}
              <span className="badge bg-warning text-dark ms-auto">
                Updated
              </span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/login"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/login" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-house-fill me-2"></i> Login{" "}
              <span className="badge bg-warning text-dark ms-auto">
                Updated
              </span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/protected"
              className={`nav-link d-flex align-items-center ${
                location.pathname === "/protected" ? "active" : "text-light"
              }`}
            >
              <i className="bi bi-house-fill me-2"></i> Protected{" "}
              <span className="badge bg-warning text-dark ms-auto">
                Updated
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

function App() {
  // const GoogleAuthWrapper = () => {
  //   return (
  //     <GoogleOAuthProvider clientId="213480563124-t1sdjed4b7puls7p43r2eg84mvej0ai0.apps.googleusercontent.com">
  //       <GoogleLogin />
  //     </GoogleOAuthProvider>
  //   );
  // };
  return (
    <BrowserRouter>
      <Header />
      <div className="d-flex">
        <Sidebar />
        <div className="flex-grow-1 p-4">
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/role" element={<Role />} />
            <Route path="/user" element={<User />} />
            <Route path="/userRole" element={<UserRole />} />
            <Route path="/customer" element={<Customer />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/protected" element={<Protected />} />
            <Route path="*" element={<NoPage />} />
            <Route />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
