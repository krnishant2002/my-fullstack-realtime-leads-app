import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav style={{ padding: 10, background: "#eee" }}>
      {token ? (
        <>
          <span>Logged in as {role.toUpperCase()} | </span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/signup")}>Signup</button>
        </>
      )}
    </nav>
  );
}