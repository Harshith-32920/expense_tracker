import {
    LuLayoutDashboard,
    LuHandCoins,
    LuWalletMinimal,
    LuLogOut
  } from "react-icons/lu";
  
  export const sidebarData = [
    {
      id: 1,
      label: "Dashboard",
      path: "/dashboard",
      icon: "LuLayoutDashboard",
    },
    {
      id: 2,
      label: "Income",
      path: "/income",
      icon: "LuWalletMinimal",
    },
    {
      id: 3,
      label: "Expenses",
      path: "/expenses",
      icon: "LuHandCoins",      
    },
    {
      id: 4,
      label: "Logout",
      path: "/logout",
      icon: "LuLogOut",
    },
  ];
  