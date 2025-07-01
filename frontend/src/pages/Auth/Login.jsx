import React, { useContext, useState} from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { UserContext } from "../../context/userContext";



const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const { updateUser } = useContext(UserContext);

  const navigate = useNavigate();

  const handleLogin = async(e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    console.log("Logging in with:", { email, password });
    setError(null);

    //Login api call
    try{
      const response = await axiosInstance.post('/auth/login', { email, password });
      const {token, user} = response.data;
      if (token){
        localStorage.setItem('token', token);
        updateUser(user);
        navigate('/dashboard');
      }
      else{
        setError('Invalid credentials');
      }
    }catch(error){
      if (error.response && error.response.data && error.response.data.message){
        setError(error.response.data.message);
      }
      else{
        setError('An error occurred. Please try again.');
      }
      console.error('Login error:', error);
    }

  };

  return (
    <AuthLayout>
      <h3 className="text-2xl font-semibold text-gray-800 text-center mb-1">
        Welcome Back!
      </h3>
      <p className="text-sm text-gray-500 text-center mb-6">
        Please login to continue
      </p>

      <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full" autoComplete="on">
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
            className="p-3 border text-black border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm text-center -mt-2">{error}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-md transition duration-300"
        >
          Login
        </button>
      </form>

      <p className="text-sm text-center mt-5 text-gray-600">
        Don't have an account?{" "}
        <a href="/signup" className="text-purple-700 hover:underline">
          Sign up
        </a>
      </p>
    </AuthLayout>
  );
};

export default Login;
