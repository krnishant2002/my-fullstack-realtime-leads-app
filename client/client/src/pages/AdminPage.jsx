import React from "react";
import AdminDashboard from "../components/AdminDashboard";

import Navbar from "../adm_components/navbaradmin";

export default function AdminPage() {
  return (
   

       <div className="agent-page">
      <Navbar />
      <div className="dashboard-container">
     
    
      <AdminDashboard />
      </div>
    </div>

    // </div>
  );
}

