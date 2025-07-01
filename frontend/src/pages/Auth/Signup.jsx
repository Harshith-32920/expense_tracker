import React, { useContext, useState } from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { FaCamera } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import axiosInstance from "../../utils/axiosInstance";
import { UserContext } from "../../context/userContext";
import uploadImage from "../../utils/uploadImage";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const { updateUser } = useContext(UserContext);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
  
    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }
  
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
  
    setError(null);
  //signup api call
    try {
      let profileImageUrl = "";
  
      if (profilePic) {
        console.log("Uploading profile image...");
        const imgUploadRes = await uploadImage(profilePic);
        console.log("Image upload response:", imgUploadRes);
        profileImageUrl = imgUploadRes.imageurl || "";
        console.log("Profile image URL:", profileImageUrl);
      }
  
      const signupData = {
        fullName: name,
        email,
        password,
        profileImageUrl,
      };
      console.log("Sending signup data:", signupData);
  
      const response = await axiosInstance.post("/auth/register", signupData);
      console.log("Signup response:", response.data);
  
      const { token, user } = response.data;
  
      if (token) {
        localStorage.setItem("token", token);
        console.log("Setting user data:", user);
        updateUser(user);
        navigate("/dashboard");
      } else {
        setError("Invalid credentials");
      }
    } catch (error) {
      console.error("Signup error:", error);
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("An error occurred. Please try again.");
      }
    }
  };
  

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  return (
    <AuthLayout>
      {/* 👤 Profile Picture Upload */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <label htmlFor="profile-upload" className="cursor-pointer">
            <img
              src={preview || "https://www.w3schools.com/howto/img_avatar.png"}
              alt="Profile Preview"
              className="w-24 h-24 rounded-full object-cover border-4 border-gray-300"
            />
            <div className="absolute bottom-0 right-0 bg-blue-600 p-1.5 rounded-full shadow-md">
              <FaCamera className="text-white text-sm" />
            </div>
          </label>
          <input
            id="profile-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleProfilePicChange}
          />
        </div>
      </div>

      <h3 className="text-2xl font-semibold text-gray-800 text-center mb-1">
        Create an Account
      </h3>
      <p className="text-sm text-gray-500 text-center mb-6">
        Sign up to start tracking your expenses
      </p>

      <form onSubmit={handleSignup} className="flex flex-col gap-4 w-full">
        {/* Name */}
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="John Doe"
            required
            className="p-3 border  text-black border-gray-300 bg-white rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="johnDoe@example.com"
            required
            className="p-3 border  text-black border-gray-300 bg-white rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1 relative">
          <label htmlFor="password" className="text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            required
            minLength="8"
            className="p-3 pr-10 border text-black border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-[38px] text-gray-500 hover:text-gray-800 focus:outline-none"
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-1 relative">
          <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="••••••••"
            required
            className="p-3 pr-10 border text-black border-gray-300 bg-white rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="absolute right-3 top-[38px] text-gray-500 hover:text-gray-800 focus:outline-none"
          >
            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm text-center -mt-2">{error}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-md transition duration-300"
        >
          Sign Up
        </button>
      </form>

      <p className="text-sm text-center mt-5 text-gray-600">
        Already have an account?{" "}
        <a href="/login" className="text-purple-600 hover:underline">
          Login here
        </a>
      </p>
    </AuthLayout>
  );
};

export default Signup;
