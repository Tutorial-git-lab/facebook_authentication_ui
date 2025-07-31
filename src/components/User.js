import axios from "axios";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

function User() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/user") // Update the URL if your route differs
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch users:", err);
        Swal.fire("Error", "Could not load users from the server", "error");
      });
  }, []);

  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(3);

  const [newUser, setNewUser] = useState({ name: "", email: "", password: "" });

  const [editUserId, setEditUserId] = useState(null);
  const [editUser, setEditUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [viewUser, setViewUser] = useState(null);

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email || !newUser.password) {
      Swal.fire("Error", "All fields are required", "error");
      return;
    }

    axios
      .post("http://localhost:5000/api/user/create", newUser)
      .then((res) => {
        setUsers([...users, res.data]); // res.data should be the created user
        setNewUser({ name: "", email: "", password: "" });
        setShowAddModal(false);
        Swal.fire("Success", "User added successfully", "success");
      })
      .catch((err) => {
        console.error("Failed to add user:", err);
        Swal.fire("Error", "Could not add user", "error");
      });
  };

  const handleDeleteUser = (id) => {
    const user = users.find((u) => u.id === id);
    Swal.fire({
      title: `http://localhost:5000/api/user/${user.name}"?`,
      text: "This cannot be undone.",
      icon: "warning",
      iconColor: "#f39c12",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#e74c3c",
      cancelButtonColor: "#95a5a6",
    }).then((result) => {
      if (result.isConfirmed) {
        setUsers(users.filter((u) => u.id !== id));
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: `"${user.name}" deleted`,
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };

  const handleEditUser = (user) => {
    setEditUserId(user.id);
    setEditUser({
      name: user.name,
      email: user.email,
      password: user.password,
    });
  };

  const handleUpdateUser = () => {
    if (!editUser.name || !editUser.email || !editUser.password) return;

    setUsers(
      users.map((u) => (u.id === editUserId ? { ...u, ...editUser } : u))
    );
    setEditUserId(null);
    setEditUser({ name: "", email: "", password: "" });
  };

  const handleDownload = () => {
    const csv = users
      .map((u) => `${u.id},${u.name},${u.email},${u.password}`)
      .join("\n");
    const blob = new Blob([`Id,Name,Email,Password\n${csv}`], {
      type: "text/csv",
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = "users.csv";
    link.click();
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>👤 User Management</h4>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => setShowAddModal(true)}
        >
          <i className="bi bi-plus-lg"></i> Add User
        </button>
      </div>

      <div className="row g-2 mb-3 align-items-center">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="col-md-4">
          <button className="btn btn-success btn-sm" onClick={handleDownload}>
            <i className="bi bi-download"></i> Export
          </button>
        </div>
        <div className="col-md-4 text-md-end">
          <label className="form-label me-2 mb-0">Items per page:</label>
          <select
            className="form-select form-select-sm d-inline-block w-auto"
            value={pageSize}
            onChange={(e) => {
              setPageSize(parseInt(e.target.value));
              setCurrentPage(1);
            }}
          >
            {[3, 5, 10].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedUsers.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.password}</td>
              <td>
                <button
                  className="btn btn-link p-0 me-2"
                  onClick={() => handleEditUser(u)}
                >
                  <i className="bi bi-pencil-fill text-primary fs-5"></i>
                </button>
                <button
                  className="btn btn-link p-0 me-2"
                  onClick={() => handleDeleteUser(u.id)}
                >
                  <i className="bi bi-trash-fill text-danger fs-5"></i>
                </button>
                <button
                  className="btn btn-link p-0"
                  onClick={() => setViewUser(u)}
                >
                  <i className="bi bi-eye-fill text-success fs-5"></i>
                </button>
              </td>
            </tr>
          ))}
          {paginatedUsers.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <nav>
        <ul className="pagination pagination-sm justify-content-center">
          {Array.from({ length: totalPages }, (_, i) => (
            <li
              key={i}
              className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Add User Modal */}
      {showAddModal && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add User</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowAddModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  {["name", "email", "password"].map((field) => (
                    <input
                      key={field}
                      type={field === "password" ? "password" : "text"}
                      className="form-control mb-2"
                      placeholder={field[0].toUpperCase() + field.slice(1)}
                      value={newUser[field]}
                      onChange={(e) =>
                        setNewUser({ ...newUser, [field]: e.target.value })
                      }
                    />
                  ))}
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={handleAddUser}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}

      {/* Edit User Modal */}
      {editUserId !== null && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit User</h5>
                  <button
                    className="btn-close"
                    onClick={() => setEditUserId(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  {["name", "email", "password"].map((field) => (
                    <input
                      key={field}
                      type={field === "password" ? "password" : "text"}
                      className="form-control mb-2"
                      value={editUser[field]}
                      onChange={(e) =>
                        setEditUser({ ...editUser, [field]: e.target.value })
                      }
                    />
                  ))}
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setEditUserId(null)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={handleUpdateUser}
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}

      {/* View User Modal */}
      {viewUser && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header bg-success text-white">
                  <h5 className="modal-title">User Details</h5>
                  <button
                    className="btn-close"
                    onClick={() => setViewUser(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  <p>
                    <strong>ID:</strong> {viewUser.id}
                  </p>
                  <p>
                    <strong>Name:</strong> {viewUser.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {viewUser.email}
                  </p>
                  <p>
                    <strong>Password:</strong> {viewUser.password}
                  </p>
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setViewUser(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </div>
  );
}

export default User;
