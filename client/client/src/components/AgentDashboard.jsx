import React, { useEffect, useState } from "react";
import { socket } from "../socket";

export default function AgentDashboard() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    socket.connect();
    socket.on("new-lead", (lead) => {
      setLeads((prev) => [lead, ...prev]);
      if (Notification.permission === "granted") {
        new Notification("🆕 New Lead", {
          body: `${lead.name} - ${lead.service}`,
        });
      }
    });

    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    return () => {
      socket.off("new-lead");
      socket.disconnect();
    };
  }, []);

  return (
    <div style={{ padding: "10px" }}>
      <h3>Agent Real-Time Leads</h3>
      {leads.length === 0 && <p>No leads yet...</p>}
      {leads.map((lead) => (
        <div
          key={lead._id}
          style={{
            background: "#fff",
            padding: "10px",
            margin: "8px 0",
            border: "1px solid #ddd",
            borderRadius: "6px",
          }}
        >
          <strong>{lead.name}</strong> ({lead.service})<br />
          📞 {lead.contact} <br />
          ✉️ {lead.email}
        </div>
      ))}
    </div>
  );
}
