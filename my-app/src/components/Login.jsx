import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("user");

    if (auth) {
      navigate("/");
    }
  }, [navigate]);

const handleLogin = async () => {
  console.warn("email,password", email, password);

  try {
    let result = await fetch("http://localhost:5000/login", {
      method: "POST",

      body: JSON.stringify({
        email,
        password,
      }),

      headers: {
        "Content-Type": "application/json",
      },
    });

    let data = await result.json();

    console.log("Response:", data);

    // Successful Login
    if (data.auth) {
      // Save User
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      // Save JWT Token
      localStorage.setItem(
        "token",
        JSON.stringify(data.auth)
      );

      alert("Login successful");

      navigate("/");
    } else {
      // Error Message
      alert(
        data.result ||
        data.message ||
        "Please enter correct details"
      );
    }

  } catch (error) {
    console.log("Login Error:", error);

    alert("Something went wrong. Please try again.");
  }
};

  return (
    <div className="signup-page">
      <div className="register">

        <div className="register-header">
          <h1>Login</h1>
          <p>Login to continue shopping with us</p>
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            className="inputBox"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label>Password</label>

          <input
            className="inputBox"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>

        <button
          className="appButton"
          type="button"
          onClick={handleLogin}
        >
          Login
        </button>

        <p className="login-text">
          Don't have an account?
          <a href="/signup"> Sign Up</a>
        </p>

      </div>
    </div>
  );
};

export default Login;