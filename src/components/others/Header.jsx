import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const Header = (props) => {
  const { handleLogout } = useContext(AuthContext);

  const logOutUser = (e) => {
    e.preventDefault(); // Prevent default form submission
    handleLogout(); // Use the context's logout function
  };

  const { loggedInUser } = useContext(AuthContext);

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium">
        Hello <br />{" "}
        <span className="text-3xl font-semibold">
          {" "}
          {loggedInUser?.firstName || "User"} 👋
        </span>{" "}
      </h1>
      <button
        onClick={logOutUser}
        className="bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-xl"
      >
        Log out
      </button>
    </div>
  );
};

export default Header;
