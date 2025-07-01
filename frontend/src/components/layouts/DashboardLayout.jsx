import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { UserContext } from "../../context/userContext";
import { useContext } from "react";
import { Navigate } from "react-router-dom";
const DashboardLayout = ({ children, activeMenu }) => {
  const { user } = useContext(UserContext);
  if(!user){
    return <Navigate to="/login" />;
  }
    return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeMenu={activeMenu}/>
      </div>
      
      {/* Main Content */}
      {user && (
        <div className="flex-1 flex flex-col lg:ml-64">
          <Navbar activeMenu={activeMenu} />
          <div className="flex-1 p-6">{children}</div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
