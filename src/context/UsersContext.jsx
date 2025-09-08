import React, { createContext, useContext, useState } from "react";

// Create context
const UsersContext = createContext();

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([
    {
      id: "U-1001",
      name: "Sneha",
      email: "sneha@tims.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: "U-1002",
      name: "Ravi",
      email: "ravi@tims.com",
      role: "Manager",
      status: "Active",
    },
    {
      id: "U-1003",
      name: "Meena",
      email: "meena@tims.com",
      role: "Staff",
      status: "Inactive",
    },
    {
      id: "U-1004",
      name: "Arjun",
      email: "arjun@tims.com",
      role: "Staff",
      status: "Active",
    },
  ]);

  return (
    <UsersContext.Provider value={{ users, setUsers }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  return useContext(UsersContext);
}
