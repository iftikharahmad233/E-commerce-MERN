import React, { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


const SignUp = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(()=>{
    const auth= localStorage.getItem('user');
    if(auth)
    {
        navigate('/')
    }
})

 const collectData = async () => {
    console.warn(name, email, password);
    let result = await fetch('http://localhost:5000/register', {
        method: 'post',
        body: JSON.stringify({ name, email, password }),
        headers: {
            'Content-Type': 'application/json'
        },
    });
    result = await result.json()
    console.log(result);
    localStorage.setItem("user", JSON.stringify(result.user));
localStorage.setItem("token", result.token);
    if (result) {
      navigate("/");
    } 

}

  return (
    <div className="signup-page">
      <div className="register">

        <div className="register-header">
          <h1>Create Account</h1>
          <p>Sign up to start shopping with us</p>
        </div>

        <div className="form-group">
          <label>Name</label>

          <input
            className="inputBox"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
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
          onClick={collectData}
          className="appButton"
          type="button"
        >
          Sign Up
        </button>

        <p className="login-text">
          Already have an account?
          <a href="/login"> Login</a>
        </p>

      </div>
    </div>
  );
};

export default SignUp;