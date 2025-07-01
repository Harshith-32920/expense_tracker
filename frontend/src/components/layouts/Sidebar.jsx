import React, { useContext } from "react";
import { sidebarData } from "../../utils/data";
import { UserContext } from "../../context/userContext";
import { useNavigate } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuHandCoins,
  LuWalletMinimal,
  LuLogOut,
  LuUser
} from "react-icons/lu";

const Sidebar = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  // Debug logging
  console.log("Sidebar - Current user data:", user);

  const handleClick = (route) => {
    if (route === "/logout") {
      handleLogout();
    } else {
      navigate(route);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/login");
  };

  const getIcon = (iconName) => {
    const icons = {
      LuLayoutDashboard: <LuLayoutDashboard />,
      LuWalletMinimal: <LuWalletMinimal />,
      LuHandCoins: <LuHandCoins />,
      LuLogOut: <LuLogOut />
    };
    return icons[iconName] || null;
  };

  const isActiveMenu = (itemPath) => {
    if (activeMenu === "Dashboard" && itemPath === "/dashboard") return true;
    if (activeMenu === "Income" && itemPath === "/income") return true;
    if (activeMenu === "Expenses" && itemPath === "/expenses") return true;
    return false;
  };

  return (
    <div className="fixed left-0 top-0 h-screen bg-white text-black w-64 p-6 space-y-4 overflow-y-auto border-r border-gray-200 z-50">
      {/* Profile Section */}
      <div className="flex flex-col items-center mb-8 pb-6 border-b border-gray-200">
        <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center mb-3">
          {user?.profileImageUrl && user.profileImageUrl !== null && user.profileImageUrl !== 'null' ? (
            <img 
              src={user.profileImageUrl} 
              alt="Profile" 
              className="w-20 h-20 rounded-full object-cover"
            />
          ) : (
            <LuUser className="text-3xl text-purple-600" />
          )}
        </div>
        <h3 className="text-lg font-semibold text-gray-800">{user?.fullName || "User"}</h3>
        <p className="text-sm text-gray-500">{user?.email || "user@example.com"}</p>
      </div>

      {/* Navigation Items */}
      {sidebarData.map((item) => (
        <button
          key={item.id}
          onClick={() => handleClick(item.path)}
          className={`flex items-center w-full gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
            isActiveMenu(item.path)
              ? 'bg-purple-700 text-white shadow-md'
              : 'hover:bg-purple-700 hover:text-white hover:shadow-md'
          }`}
        >
          <span className="text-xl">{getIcon(item.icon)}</span>
          <span className="text-md font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default Sidebar;
