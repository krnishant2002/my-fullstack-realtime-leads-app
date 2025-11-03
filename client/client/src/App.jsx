// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// // import ClientPage from "./pages/ClientPage";
// import ClientPage from "./c_components/ClientPage";
// import AdminPage from "./pages/AdminPage";
// import AgentPage from "./pages/AgentPage";

// export default function App() {
//   return (
//     <Router>
//       <nav style={{ padding: "10px", background: "#eee" }}>
//         <Link to="/client" style={{ marginRight: "20px" }}>Client</Link>
//         <Link to="/admin" style={{ marginRight: "20px" }}>Admin</Link>
//         <Link to="/agent">Agent</Link>
//       </nav>

//       <Routes>
//         <Route path="/client" element={<ClientPage />} />
//         <Route path="/admin" element={<AdminPage />} />
//         <Route path="/agent" element={<AgentPage />} />
//         <Route path="*" element={<ClientPage />} /> {/* Default route */}
//       </Routes>
//     </Router>
//   );
// }


// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import ClientPage from "./pages/ClientPage";
// import AgentPage from "./pages/AgentPage";
// import AdminPage from "./pages/AdminPage";
// import Navbar from "./components/Navbar";

// function App() {
//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");

//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* Role-based Protected Routes */}
//         <Route
//           path="/client"
//           element={token && role === "client" ? <ClientPage /> : <Navigate to="/login" />}
//         />
//         <Route
//           path="/agent"
//           element={token && role === "agent" ? <AgentPage /> : <Navigate to="/login" />}
//         />
//         <Route
//           path="/admin"
//           element={token && role === "admin" ? <AdminPage /> : <Navigate to="/login" />}
//         />

//         {/* Default route */}
//         <Route path="*" element={<Navigate to="/login" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import ClientPage from "./c_components/ClientPage";
import AgentPage from "./pages/AgentPage";
import AdminPage from "./pages/AdminPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/client" element={<ClientPage />} />
        <Route path="/agent" element={<AgentPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;
