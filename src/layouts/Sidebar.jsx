import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice"; // your logout action
import Swal from "sweetalert2";

const Sidebar = ({ navs, appName, onNavSelect, selectedNav }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [ripple, setRipple] = useState({ x: 0, y: 0, visible: false });
  const navigate = useNavigate();
  const dispatch = useDispatch(); // ✅ define dispatch

  const handleLogout = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });

    // Show confirmation modal first
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out from the application.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, logout",
      cancelButtonText: "Cancel",
      background: "rgba(0,0,0,0.8)",
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        // Clear Redux state
        dispatch(logout());

        // Clear session storage
        sessionStorage.removeItem("authToken");
        sessionStorage.removeItem("userData");
        sessionStorage.clear();

        // Navigate to login page
        navigate("/", { replace: true });
      }

      // Remove ripple effect
      setRipple({ ...ripple, visible: false });
    });
  };

  return (
    <div
      className={`h-full flex flex-col justify-between bg-white/20 backdrop-blur-lg shadow-lg transition-all duration-300 ${isOpen ? "w-64" : "w-16"
        }`}
    >
      {/* Top section */}
      <div>
        <div className="flex justify-between items-center p-4">
          <h2 className={`text-white font-bold capitalize ${isOpen ? "block" : "hidden"}`}>
            {appName}
          </h2>
          <button
            className="text-white font-bold"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "⏴" : "⏵"}
          </button>
        </div>

        {/* Navigation options */}
        <ul className="mt-4">
          {navs.map((nav, index) => (
            <li
              key={index}
              className={`text-white p-3 capitalize hover:bg-white/30 cursor-pointer rounded-md transition-all duration-300
    ${selectedNav === nav ? "bg-white/30" : ""}
  `}
              onClick={() => onNavSelect && onNavSelect(nav)}
            >
              {isOpen ? nav : nav.charAt(0)}
            </li>

          ))}
        </ul>
      </div>

      {/* Bottom section: Logout button */}
      <div className="p-4 relative">
        <button
          onClick={handleLogout}
          className={`
            relative w-full p-3 rounded-xl font-semibold text-white text-center
            bg-white/10 backdrop-blur-md
            shadow-inner shadow-white/20
            hover:shadow-lg hover:shadow-purple-500/40
            overflow-hidden
            transition-all duration-300
            border border-white/30
            ${isOpen ? "text-base" : "text-lg"}
          `}
        >
          {isOpen ? "Logout" : "⏏"}

          {/* Ripple effect */}
          {ripple.visible && (
            <span
              style={{
                top: ripple.y,
                left: ripple.x,
              }}
              className="absolute w-6 h-6 bg-white/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-ripple"
            />
          )}
        </button>
      </div>

      {/* Ripple animation styles */}
      <style>
        {`
          @keyframes ripple {
            0% {
              transform: scale(0);
              opacity: 0.7;
            }
            100% {
              transform: scale(8);
              opacity: 0;
            }
          }
          .animate-ripple {
            animation: ripple 0.5s linear;
          }
        `}
      </style>
    </div>
  );
};

export default Sidebar;
