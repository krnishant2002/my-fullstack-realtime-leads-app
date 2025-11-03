import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/AuthPage.css";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "client",
  });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ✅ LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3333/api/auth/login", {
        email: form.email,
        password: form.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role.toLowerCase());

          localStorage.setItem("name", res.data.name);
    localStorage.setItem("email", res.data.email);


      

     

      if (res.data.role === "client") navigate("/client");
      else if (res.data.role === "agent") navigate("/agent");
      else if (res.data.role === "admin") navigate("/admin");
      else alert("Unknown role!");
    } catch (err) {
      console.error("Login Error:", err);
      alert("Invalid credentials");
    }
  };

  // ✅ SIGNUP FUNCTION
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3333/api/auth/signup", form);
      alert("Signup successful! Now login.");
      setIsLogin(true);
    } catch (err) {
      console.error("Signup Error:", err);
      alert("Signup failed!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLogin ? "Login to Your Account" : "Create New Account"}</h2>

        <form onSubmit={isLogin ? handleLogin : handleSignup}>
          {!isLogin && (
            <>
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                
              />
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                required
              >
                <option value="client">Client</option>
                <option value="agent">Agent</option>
                <option value="admin">Admin</option>
              </select>
            </>
          )}

          <input
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            
          />

          <button type="submit">{isLogin ? "Login" : "Signup"}</button>
        </form>

        <p className="toggle-text">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <span onClick={() => setIsLogin(false)}>Create New Account</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)}>Login Here</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
