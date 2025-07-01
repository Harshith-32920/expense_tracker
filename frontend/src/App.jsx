import React from "react";
import axiosInstance from "./utils/axiosInstance";
import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import Home from "./pages/Dashboard/Home";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Income from "./pages/Dashboard/Income";
import Expense from "./pages/Dashboard/Expense";
import { UserProvider } from './context/userContext';


const App = () => {
  return (
    <>
      <UserProvider>
        <div>
          <Router>
            <Routes>
              <Route path="/" element={<Root />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dashboard" element={<Home />} />
              <Route path="/income" element={<Income />} />
              <Route path="/expenses" element={<Expense />} />
            </Routes>
          </Router>
        </div>
      </UserProvider>
    </>
  );
};

export default App;

const Root = () => {
  //check if roken is present in local storage
  const isAuthenticated = !!localStorage.getItem("token");

  //redirect to dashboard if authenticated and  login page if not authenticated
  return isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />

}


