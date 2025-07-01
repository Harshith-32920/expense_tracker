import React, { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import Sidebar from "./Sidebar";

const Navbar = ({ activeMenu }) => {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between gap-5 bg-white border-b border-gray-200 p-4 shadow-sm">
        {/* Toggle Button */}
        <button
          className="block lg:hidden text-gray-700 hover:text-purple-600 transition-colors"
          onClick={() => setOpenSidebar(!openSidebar)}
        >
          {openSidebar ? (
            <HiOutlineX className="text-2xl" />
          ) : (
            <HiOutlineMenu className="text-2xl" />
          )}
        </button>

        {/* Title */}
        <h2 className="text-purple-600 text-xl font-bold text-gray-800">Expense Tracker | {activeMenu}</h2>
        
        {/* Spacer for mobile */}
        <div className="w-8 lg:hidden"></div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {openSidebar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setOpenSidebar(false)}>
          <div className="fixed top-0 left-0 w-64 h-full z-50" onClick={(e) => e.stopPropagation()}>
            <Sidebar />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
