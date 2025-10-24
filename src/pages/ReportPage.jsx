import React from "react";
import { useSelector } from "react-redux";
import Sidebar from "../layouts/Sidebar";

const ReportPage = () => {
  const { user } = useSelector((state) => state.auth);
  const reportPerm = user?.userPermissions.find((p) => p.app === "nipun_report");

  return (
    <div className="relative w-screen h-screen bg-gray-900 overflow-hidden flex">
      {/* Animated background blobs */}
      <div className="absolute w-full h-full">
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-500 rounded-full opacity-50 animate-blob"></div>
        <div className="absolute top-[50%] left-[70%] w-[400px] h-[400px] bg-pink-500 rounded-full opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute top-[70%] left-[20%] w-[200px] h-[200px] bg-blue-500 rounded-full opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="absolute w-full h-full backdrop-blur-md"></div>

      {/* Sidebar */}
      <Sidebar navs={reportPerm?.navs || []} appName={reportPerm?.app || ""} />

      {/* Main content */}
      <div className="flex-1 p-8 relative z-10 text-white">
        <h1 className="text-3xl font-bold mb-4">Report Page</h1>
        <p>Select an option from the sidebar to view details.</p>
      </div>
    </div>
  );
};

export default ReportPage;
