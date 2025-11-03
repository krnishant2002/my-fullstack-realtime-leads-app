


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { socket } from "../socket";
// import "../styles/Admindashboard.css";

// export default function AdminDashboard() {
//   const [leads, setLeads] = useState([]);

//   useEffect(() => {
//     const fetchLeads = async () => {
//       const res = await axios.get(`${import.meta.env.VITE_API_BASE}/api/leads`);
//       setLeads(res.data);
//     };
//     fetchLeads();

//     socket.connect();
//     socket.on("new-lead", (data) => {
//       setLeads((prev) => [data, ...prev]);
//     });

//     return () => {
//       socket.off("new-lead");
//       socket.disconnect();
//     };
//   }, []);

//   return (
//     <div className="admin-dashboard">
//       <h2 className="dashboard-title">📊 Admin Dashboard</h2>

//       <div className="card">
//         <h3 className="section-title">All Leads (Realtime)

//           <a href="http://localhost:3333/api/leads/download/excel" className="btn btn-success">
//   <i className="fas fa-file-excel"></i> Excel
// </a>
// <a href="http://localhost:3333/api/leads/download/pdf" className="btn btn-danger">
//   <i className="fas fa-file-pdf"></i> PDF
// </a>

//         </h3>
//         <table className="lead-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Contact</th>
//               <th>Email</th>
//               <th>Service</th>
//               <th>Message</th>
//               <th>Source</th>
//             </tr>
//           </thead>
//           <tbody>
//             {leads.length > 0 ? (
//               leads.map((lead) => (
//                 <tr key={lead._id}>
//                   <td>{lead.name}</td>
//                   <td>{lead.contact}</td>
//                   <td>{lead.email}</td>
//                   <td>{lead.service}</td>
//                   <td>{lead.message}</td>
//                   <td>{lead.source}</td>



//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="5" className="no-data">
//                   No leads yet
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

      
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import axios from "axios";
import { socket } from "../socket";
import "../styles/AdminDashboard.css";

export default function AdminDashboard() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    const fetchLeads = async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE}/api/leads`);
      setLeads(res.data);
    };
    fetchLeads();

    socket.connect();
    socket.on("new-lead", (data) => {
      setLeads((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("new-lead");
      socket.disconnect();
    };
  }, []);

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <h2>📊 Admin Dashboard</h2>
        <div className="report-buttons">
          <a
            href="http://localhost:3333/api/leads/download/excel"
            className="btn btn-success"
          >
            <i className="fa-solid fa-file-excel"></i> Excel
          </a>
          <a
            href="http://localhost:3333/api/leads/download/pdf"
            className="btn btn-danger"
          >
            <i className="fa-solid fa-file-pdf"></i> PDF
          </a>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="card">
          <h3>All Leads (Realtime)</h3>

          <div className="table-container">
            <table className="lead-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Service</th>
                  <th>Message</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {leads.length > 0 ? (
                  leads.map((lead) => (
                    <tr key={lead._id}>
                      <td>{lead.name}</td>
                      <td>{lead.contact}</td>
                      <td>{lead.email}</td>
                      <td>{lead.service}</td>
                      <td>{lead.message}</td>
                      <td className={`source-tag ${lead.source}`}>
                        {lead.source}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-data">
                      No leads yet 🚫
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
