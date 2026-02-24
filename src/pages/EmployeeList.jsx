import { useState, useEffect } from "react";
import Table from "../components/Tables";
import "../styles/css/EmployeeList.css";
import { useEmployees } from "../context/EmployeeContext";

const EmployeeList = () => {
  const { employees } = useEmployees();

  // Define columns
  const columns = [
    { Header: "First Name", accessor: "firstName" },
    { Header: "Last Name", accessor: "lastName" },
    { Header: "Start Date", accessor: "startDate" },
    { Header: "Department", accessor: "department" },
    { Header: "Date of Birth", accessor: "dateOfBirth" },
    { Header: "Street", accessor: "street" },
    { Header: "City", accessor: "city" },
    { Header: "State", accessor: "state" },
    { Header: "Zip Code", accessor: "zipCode" },
  ];

  return (
    <main>
      <header className="home__header">
        <h1>Current Employees</h1>
        <a href="/">Home</a>
      </header>

      <Table data={employees} columns={columns} />
    </main>
  );
};

export default EmployeeList;
