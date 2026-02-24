import { createContext, useContext, useState } from "react";

const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
    const [employees, setEmployees] = useState(
        JSON.parse(localStorage.getItem("employees")) || []
    );

    // Add employee to state and localStorage
    const addEmployee = (employee) => {
        const updated = [...employees, employee];
        setEmployees(updated);
        localStorage.setItem("employees", JSON.stringify(updated));
    };

    return (
        <EmployeeContext.Provider value={{ employees, addEmployee }}>
            {children}
        </EmployeeContext.Provider>
    );
};

export const useEmployees = () => useContext(EmployeeContext);