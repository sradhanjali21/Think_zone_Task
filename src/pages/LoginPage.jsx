import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Swal from "sweetalert2";

// Validation schema
const schema = yup.object().shape({
  authId: yup
    .string()
    .required("User ID is required")
    .matches(/^\d+$/, "User ID must be numbers only")
    .min(10, "User ID must be at least 10 digits"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, error } = useSelector((state) => state.auth);
  console.log("userdata", user)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    dispatch(loginUser({ authId: data.authId, password: data.password }));
  };

  useEffect(() => {
    if (user) {
      // Show SweetAlert success message
      Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: `Welcome ${user?.firstName || "User"}`,
        timer: 1000,
        showConfirmButton: false,
      });
      navigate("/Menu");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user) {
      // Check if admin
      if (user.userCategory === "admin") {
        navigate("/Menu");
        return;
      }

      // Normal user
      const permissions = user.userPermissions.map((p) => p.app);

      if (permissions.includes("nipun_report")) {
        navigate("/report");
      } else if (permissions.includes("nipun_mis")) {
        navigate("/mis");
      }
    }
  }, [user, navigate]);


  return (
    <div className="relative w-screen h-screen bg-gray-900 overflow-hidden flex items-center justify-center">
      {/* Background blobs */}
      <div className="absolute w-full h-full">
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-500 rounded-full opacity-50 animate-blob"></div>
        <div className="absolute top-[50%] left-[70%] w-[400px] h-[400px] bg-pink-500 rounded-full opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute top-[70%] left-[20%] w-[200px] h-[200px] bg-blue-500 rounded-full opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      {/* Blur overlay */}
      <div className="absolute w-full h-full backdrop-blur-md"></div>

      {/* Login form */}
      <div className="relative z-10 w-96 p-8 bg-white/20 backdrop-blur-lg rounded-xl shadow-lg border border-white/30">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <input
              type="text"
              placeholder="User ID"
              {...register("authId")}
              className={`p-3 rounded-md bg-white/80 focus:bg-white focus:outline-none transition w-full ${errors.authId ? "border-red-500 border" : ""
                }`}
            />
            {errors.authId && (
              <p className="text-red-500 text-sm mt-1">{errors.authId.message}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              {...register("password")}
              className={`p-3 rounded-md bg-white/80 focus:bg-white focus:outline-none transition w-full ${errors.password ? "border-red-500 border" : ""
                }`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold p-3 rounded-md transition"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>

          {error && (
            <p className="text-red-500 text-center mt-2">
              {error.message ? error.message : error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
