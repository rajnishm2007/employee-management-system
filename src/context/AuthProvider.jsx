import React, { createContext, useState, useEffect } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/LocalStorage";
import { initialData } from "../utils/LocalStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data and check for existing login
  useEffect(() => {
    const initializeData = () => {
      try {
        // Get existing data from localStorage
        const { employees, admin, loggedInUser: savedUser } = getLocalStorage();

        // If no data exists, initialize from initialData
        if (!employees || employees.length === 0) {
          const newEmployees = initialData.filter(
            (user) => user.role === "employee"
          );
          const newAdmin = initialData.find((user) => user.role === "admin");

          setLocalStorage(newEmployees, newAdmin, savedUser);
          setUserData({ employees: newEmployees, admin: newAdmin });
        } else {
          setUserData({ employees, admin });
        }

        // Restore logged in user if exists
        if (savedUser) {
          // Get fresh user data from current employees list
          const freshUser = employees.find((u) => u.id === savedUser.id);
          if (freshUser) {
            setLoggedInUser(freshUser);
            setLocalStorage(employees || [], admin || {}, freshUser);
          }
        }

        setIsLoading(false);
      } catch (error) {
        console.error("Error initializing data:", error);
        setIsLoading(false);
      }
    };

    initializeData();
  }, []);

  const handleLogin = (email, password) => {
    try {
      // For admin login
      if (email === "admin@me.com" && password === "123") {
        const admin = initialData.find((user) => user.role === "admin");
        setLoggedInUser(admin);
        // Save to localStorage
        setLocalStorage(userData.employees, userData.admin, admin);
        return true;
      }

      console.log("Current userData:", JSON.stringify(userData, null, 2));

      // For employee login
      const employees = JSON.parse(localStorage.getItem("employees"));
      const employee = employees.find(
        (user) =>
          user.role === "employee" &&
          user.email === email &&
          user.password === password
      );

      if (employee) {
        console.log("Found employee:", JSON.stringify(employee, null, 2));
        setLoggedInUser(employee);
        setUserData({ employees, admin: userData.admin });
        // Save to localStorage with current employee data
        setLocalStorage(employees, userData.admin, employee);
        return true;
      }

      return false;
    } catch (error) {
      console.error("Error during login:", error);
      return false;
    }
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    // Clear only the logged-in user from localStorage, keep other data
    setLocalStorage(userData.employees, userData.admin, null);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider
      value={{
        userData,
        setUserData,
        loggedInUser,
        handleLogin,
        handleLogout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
