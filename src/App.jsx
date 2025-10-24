import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import MenuPage from "./pages/MenuPage";
import ReportPage from "./pages/ReportPage";
import MISPage from "./pages/MISPage";
import PrivateRoute from "./Route/PrivateRoute";
import DashboardPage from "./pages/DashboardPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/Menu"
          element={
            <PrivateRoute>
              <MenuPage />
            </PrivateRoute>
          }
        />
        {/* Report App */}
        <Route path="/report" element={<PrivateRoute><DashboardPage appKey="nipun_report" /></PrivateRoute>}>
          <Route path=":navName" element={<DashboardPage appKey="nipun_report" />} />
        </Route>

        {/* MIS App */}
        <Route path="/mis" element={<PrivateRoute><DashboardPage appKey="nipun_mis" /></PrivateRoute>}>
          <Route path=":navName" element={<DashboardPage appKey="nipun_mis" />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
