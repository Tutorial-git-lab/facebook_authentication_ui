import axios from "axios";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

function UserRole() {
  const [userRoles, setUserRoles] = useState([]);
  const [newUserRole, setNewUserRole] = useState({ userId: "", roleId: "" });
  const [editUserRoleId, setEditUserRoleId] = useState(null);
  const [editUserRole, setEditUserRole] = useState({ userId: "", roleId: "" });
  const [viewUserRole, setViewUserRole] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/userRole")
      .then((res) => setUserRoles(res.data))
      .catch(() =>
        Swal.fire("Error", "Failed to load user roles from server", "error")
      );
  }, []);

  const handleAdd = () => {
    if (!newUserRole.userId || !newUserRole.roleId) {
      Swal.fire("Error", "Both UserId and RoleId are required", "error");
      return;
    }

    axios
      .post("http://localhost:5000/api/userRole/create", newUserRole)
      .then((res) => {
        setUserRoles([...userRoles, res.data]);
        setNewUserRole({ userId: "", roleId: "" });
        setShowAddModal(false);
        Swal.fire("Success", "UserRole added", "success");
      })
      .catch(() => Swal.fire("Error", "Failed to add user role", "error"));
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:5000/api/userRole/${id}`)
          .then(() => {
            setUserRoles(userRoles.filter((ur) => ur.id !== id));
            Swal.fire("Deleted!", "UserRole has been deleted.", "success");
          })
          .catch(() =>
            Swal.fire("Error", "Failed to delete user role", "error")
          );
      }
    });
  };

  const handleEdit = (ur) => {
    setEditUserRoleId(ur.id);
    setEditUserRole({ userId: ur.userId, roleId: ur.roleId });
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:5000/api/userRole/${editUserRoleId}`, editUserRole)
      .then(() => {
        setUserRoles(
          userRoles.map((ur) =>
            ur.id === editUserRoleId ? { ...ur, ...editUserRole } : ur
          )
        );
        setEditUserRoleId(null);
        setEditUserRole({ userId: "", roleId: "" });
        Swal.fire("Success", "UserRole updated", "success");
      })
      .catch(() => Swal.fire("Error", "Update failed", "error"));
  };

  const filteredRoles = userRoles.filter(
    (ur) =>
      ur.userId.toString().includes(searchTerm) ||
      ur.roleId.toString().includes(searchTerm)
  );

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedRoles = filteredRoles.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(filteredRoles.length / pageSize);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h4>🔐 User Role Management</h4>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => setShowAddModal(true)}
        >
          <i className="bi bi-plus-lg"></i> Add UserRole
        </button>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search by UserId or RoleId"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>UserId</th>
            <th>RoleId</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedRoles.map((ur) => (
            <tr key={ur.id}>
              <td>{ur.id}</td>
              <td>{ur.userId}</td>
              <td>{ur.roleId}</td>
              <td>
                <button
                  className="btn btn-link p-0 me-2"
                  onClick={() => handleEdit(ur)}
                >
                  <i className="bi bi-pencil-fill text-primary fs-5"></i>
                </button>
                <button
                  className="btn btn-link p-0 me-2"
                  onClick={() => handleDelete(ur.id)}
                >
                  <i className="bi bi-trash-fill text-danger fs-5"></i>
                </button>
                <button
                  className="btn btn-link p-0"
                  onClick={() => setViewUserRole(ur)}
                >
                  <i className="bi bi-eye-fill text-success fs-5"></i>
                </button>
              </td>
            </tr>
          ))}
          {paginatedRoles.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">
                No user roles found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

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

      {/* Add Modal */}
      {showAddModal && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add UserRole</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowAddModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  {["userId", "roleId"].map((field) => (
                    <input
                      key={field}
                      type="text"
                      className="form-control mb-2"
                      placeholder={field}
                      value={newUserRole[field]}
                      onChange={(e) =>
                        setNewUserRole({
                          ...newUserRole,
                          [field]: e.target.value,
                        })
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
                  <button className="btn btn-primary" onClick={handleAdd}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}

      {/* Edit Modal */}
      {editUserRoleId !== null && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit UserRole</h5>
                  <button
                    className="btn-close"
                    onClick={() => setEditUserRoleId(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  {["userId", "roleId"].map((field) => (
                    <input
                      key={field}
                      type="text"
                      className="form-control mb-2"
                      value={editUserRole[field]}
                      onChange={(e) =>
                        setEditUserRole({
                          ...editUserRole,
                          [field]: e.target.value,
                        })
                      }
                    />
                  ))}
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setEditUserRoleId(null)}
                  >
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={handleUpdate}>
                    Update
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}

      {/* View Modal */}
      {viewUserRole && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header bg-success text-white">
                  <h5 className="modal-title">UserRole Details</h5>
                  <button
                    className="btn-close"
                    onClick={() => setViewUserRole(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  <p>
                    <strong>ID:</strong> {viewUserRole.id}
                  </p>
                  <p>
                    <strong>UserId:</strong> {viewUserRole.userId}
                  </p>
                  <p>
                    <strong>RoleId:</strong> {viewUserRole.roleId}
                  </p>
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setViewUserRole(null)}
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

export default UserRole;
