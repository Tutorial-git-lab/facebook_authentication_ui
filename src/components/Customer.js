import axios from "axios";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

function Customer() {
  const [customers, setCustomers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(3);
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    address: "",
  });
  const [editCustomerId, setEditCustomerId] = useState(null);
  const [editCustomer, setEditCustomer] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    address: "",
  });
  const [viewCustomer, setViewCustomer] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/customer") // update your API endpoint accordingly
      .then((res) => setCustomers(res.data))
      .catch((err) => {
        console.error("Error loading customers:", err);
        Swal.fire("Error", "Could not load customers", "error");
      });
  }, []);

  const handleAddCustomer = () => {
    const { name, email, password, mobile, address } = newCustomer;
    if (!name || !email || !password || !mobile || !address) {
      return Swal.fire("Error", "All fields are required", "error");
    }

    axios
      .post("http://localhost:5000/api/customer/create", newCustomer)
      .then((res) => {
        setCustomers([...customers, res.data]);
        setNewCustomer({
          name: "",
          email: "",
          password: "",
          mobile: "",
          address: "",
        });
        setShowAddModal(false);
        Swal.fire("Success", "Customer added", "success");
      })
      .catch((err) => {
        console.error("Add failed:", err);
        Swal.fire("Error", "Could not add customer", "error");
      });
  };

  const handleDeleteCustomer = (id) => {
    const customer = customers.find((c) => c.id === id);
    Swal.fire({
      title: `Delete "${customer.name}"?`,
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:5000/api/customer/${id}`);
        setCustomers(customers.filter((c) => c.id !== id));
        Swal.fire(
          "Deleted!",
          `"${customer.name}" has been deleted.`,
          "success"
        );
      }
    });
  };

  const handleEditCustomer = (customer) => {
    setEditCustomerId(customer.id);
    setEditCustomer({ ...customer });
  };

  const handleUpdateCustomer = () => {
    const { name, email, password, mobile, address } = editCustomer;
    if (!name || !email || !password || !mobile || !address) return;

    // axios.put(...) <-- optional
    setCustomers(
      customers.map((c) =>
        c.id === editCustomerId ? { ...c, ...editCustomer } : c
      )
    );
    setEditCustomerId(null);
    setEditCustomer({
      name: "",
      email: "",
      password: "",
      mobile: "",
      address: "",
    });
  };

  const handleDownload = () => {
    const csv = customers
      .map(
        (c) =>
          `${c.id},${c.name},${c.email},${c.password},${c.mobile},${c.address}`
      )
      .join("\n");
    const blob = new Blob([`Id,Name,Email,Password,Mobile,Address\n${csv}`], {
      type: "text/csv",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "customers.csv";
    link.click();
  };

  const filteredCustomers = customers.filter(
    (c) =>
      (c?.name && c.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c?.email && c.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedCustomers = filteredCustomers.slice(
    startIndex,
    startIndex + pageSize
  );
  const totalPages = Math.ceil(filteredCustomers.length / pageSize);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h4>👥 Customer Management</h4>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => setShowAddModal(true)}
        >
          <i className="bi bi-plus-lg"></i> Add Customer
        </button>
      </div>

      <div className="row g-2 mb-3 align-items-center">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search by name, email or mobile..."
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
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            {[3, 5, 10].map((size) => (
              <option key={size}>{size}</option>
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
            <th>Mobile</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedCustomers.length > 0 ? (
            paginatedCustomers.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.password}</td>
                <td>{c.mobile}</td>
                <td>{c.address}</td>
                <td>
                  <button
                    className="btn btn-link p-0 me-2"
                    onClick={() => handleEditCustomer(c)}
                  >
                    <i className="bi bi-pencil-fill text-primary fs-5"></i>
                  </button>
                  <button
                    className="btn btn-link p-0 me-2"
                    onClick={() => handleDeleteCustomer(c.id)}
                  >
                    <i className="bi bi-trash-fill text-danger fs-5"></i>
                  </button>
                  <button
                    className="btn btn-link p-0"
                    onClick={() => setViewCustomer(c)}
                  >
                    <i className="bi bi-eye-fill text-success fs-5"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No customers found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <ul className="pagination pagination-sm justify-content-center">
        {Array.from({ length: totalPages }, (_, i) => (
          <li
            key={i}
            className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
          >
            <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
              {i + 1}
            </button>
          </li>
        ))}
      </ul>

      {/* Add Modal */}
      {showAddModal && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add Customer</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowAddModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  {["name", "email", "password", "mobile", "address"].map(
                    (field) => (
                      <input
                        key={field}
                        type={field === "password" ? "password" : "text"}
                        className="form-control mb-2"
                        placeholder={
                          field.charAt(0).toUpperCase() + field.slice(1)
                        }
                        value={newCustomer[field]}
                        onChange={(e) =>
                          setNewCustomer({
                            ...newCustomer,
                            [field]: e.target.value,
                          })
                        }
                      />
                    )
                  )}
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={handleAddCustomer}
                  >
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
      {editCustomerId !== null && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit Customer</h5>
                  <button
                    className="btn-close"
                    onClick={() => setEditCustomerId(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  {["name", "email", "password", "mobile", "address"].map(
                    (field) => (
                      <input
                        key={field}
                        type={field === "password" ? "password" : "text"}
                        className="form-control mb-2"
                        value={editCustomer[field]}
                        onChange={(e) =>
                          setEditCustomer({
                            ...editCustomer,
                            [field]: e.target.value,
                          })
                        }
                      />
                    )
                  )}
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setEditCustomerId(null)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={handleUpdateCustomer}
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

      {/* View Modal */}
      {viewCustomer && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header bg-success text-white">
                  <h5 className="modal-title">Customer Details</h5>
                  <button
                    className="btn-close"
                    onClick={() => setViewCustomer(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  {["id", "name", "email", "password", "mobile", "address"].map(
                    (field) => (
                      <p key={field}>
                        <strong>
                          {field.charAt(0).toUpperCase() + field.slice(1)}:
                        </strong>{" "}
                        {viewCustomer[field]}
                      </p>
                    )
                  )}
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setViewCustomer(null)}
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

export default Customer;
