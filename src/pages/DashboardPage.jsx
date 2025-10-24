import React, { useState, useEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import Sidebar from "../layouts/Sidebar";
import { useParams, useNavigate } from "react-router-dom";

const DashboardPage = ({ appKey }) => {
  const { navName } = useParams(); // get nav from URL
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  // Get app permissions
  const appPerm = user?.userPermissions.find((p) => p.app === appKey);

  // Convert nav strings to objects with name and content
  const navObjects = useMemo(() => {
    return appPerm?.navs?.map((nav) => ({
      name: nav,
      content: `You selected ${nav}`, // can replace with actual component later
    })) || [];
  }, [appPerm]);

  // Track selected nav
  const [selectedNav, setSelectedNav] = useState(() => {
    // Initialize based on URL or first nav
    const navFromUrl = navObjects.find((n) => n.name === navName);
    return navFromUrl || navObjects[0] || { name: "", content: "" };
  });

  // Update selectedNav whenever URL changes
  useEffect(() => {
    const navFromUrl = navObjects.find((n) => n.name === navName);
    if (navFromUrl) setSelectedNav(navFromUrl);
  }, [navName, navObjects]);

  // Redirect to first nav if URL empty
  useEffect(() => {
    if (!navName && navObjects.length > 0) {
      navigate(`${navObjects[0].name}`, { replace: true });
    }
  }, [navName, navObjects, navigate]);

  // Update page title
  useEffect(() => {
    document.title = selectedNav?.name || appPerm?.app || "Dashboard";
  }, [selectedNav, appPerm]);

  if (!appPerm) {
    return (
      <div className="flex items-center justify-center w-screen h-screen text-white">
        You do not have access to this app.
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen bg-gray-900 overflow-hidden flex">
      {/* Background blobs */}
      <div className="absolute w-full h-full">
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-500 rounded-full opacity-50 animate-blob"></div>
        <div className="absolute top-[50%] left-[70%] w-[400px] h-[400px] bg-pink-500 rounded-full opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute top-[70%] left-[20%] w-[200px] h-[200px] bg-blue-500 rounded-full opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="absolute w-full h-full backdrop-blur-md"></div>

      <Sidebar
        navs={navObjects.map((nav) => nav.name)}
        appName={appPerm?.app || ""}
        onNavSelect={(nav) => navigate(nav)}
        selectedNav={selectedNav?.name}
      />

      {/* Main content */}
      <div className="flex-1 p-8 relative z-10 text-white">
        <h1 className="text-3xl font-bold mb-4 capitalize">{selectedNav?.name}</h1>
        <div className="mt-4 capitalize">{selectedNav?.content}</div>
      </div>
    </div>
  );
};

export default DashboardPage;
