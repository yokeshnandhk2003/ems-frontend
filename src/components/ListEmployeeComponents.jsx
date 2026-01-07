import React, { useEffect, useState } from "react";
import { deleteEmployee, listemployees } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const navigator = useNavigate();

  useEffect(() => {
    getAllEmployees();
  }, []);

  function getAllEmployees() {
    listemployees()
      .then((response) => setEmployees(response.data))
      .catch((error) => console.error(error));
  }

  function addNewEmployee() {
    navigator("/add-employee");
  }

  function updateEmployee(id) {
    navigator(`/update-employee/${id}`);
  }

  function removeEmployee(id) {
    deleteEmployee(id)
      .then(() => getAllEmployees())
      .catch((error) => console.error(error));
  }

  return (
    <div className="employee-page">

      {/* HEADER */}
      <div className="employee-header">
        <h2>List of Employees</h2>
        <button className="btn primary" onClick={addNewEmployee}>
          Add Employee
        </button>
      </div>

      {/* MAIN CONTENT (IMPORTANT) */}
      <div className="main-content">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee Id</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn info"
                        onClick={() => updateEmployee(emp.id)}
                      >
                        Update
                      </button>
                      <button
                        className="btn danger"
                        onClick={() => removeEmployee(emp.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default ListEmployeeComponent;
