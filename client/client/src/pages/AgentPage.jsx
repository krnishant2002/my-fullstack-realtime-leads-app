// import React from "react";
// import AgentDashboard from "../components/AgentDashboard";

// export default function AgentPage() {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Agent Dashboard</h2>
//       <AgentDashboard />
//     </div>
//   );
// }


import React from "react";
import AgentDashboard from "../components/AgentDashboard";
import Navbar from "../adm_components/Navbar" // ✅ Import Navbar

export default function AgentPage() {
  return (
    <div className="agent-page">
      <Navbar />
      <div className="dashboard-container">
        <h2>Agent Dashboard</h2>
        <div className="dashboard-box">
          <AgentDashboard />
        </div>
      </div>
    </div>
  );
}
