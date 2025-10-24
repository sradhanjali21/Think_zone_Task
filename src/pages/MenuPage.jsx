import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const MenuPage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleNavigate = (app) => {
    // Navigate based on app name from API
    if (app === "nipun_report") navigate("/report");
    if (app === "nipun_mis") navigate("/mis");
  };

  return (
    <div className="relative w-screen h-screen bg-gray-900 overflow-hidden flex items-center justify-center">
      {/* Animated background blobs */}
      <div className="absolute w-full h-full">
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-500 rounded-full opacity-50 animate-blob"></div>
        <div className="absolute top-[50%] left-[70%] w-[400px] h-[400px] bg-pink-500 rounded-full opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute top-[70%] left-[20%] w-[200px] h-[200px] bg-blue-500 rounded-full opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="absolute w-full h-full backdrop-blur-md"></div>

      {/* Centered buttons */}
      <div className="relative z-10 flex gap-8">
        {user?.userPermissions.map((perm) => (
          <button
            key={perm.app}
            className="w-48 p-5 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl shadow-lg transition transform hover:scale-105"
            onClick={() => handleNavigate(perm.app)}
          >
            {/* Show app name in readable format */}
            {perm.app === "nipun_report" ? "Report" : perm.app === "nipun_mis" ? "MIS" : perm.app}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuPage;
