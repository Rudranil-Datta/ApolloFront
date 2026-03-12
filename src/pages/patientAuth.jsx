import { useState } from "react";
import axios from "axios";
import "./patientAuth.css";

export default function PatientAuth() {

  const [active, setActive] = useState(false);

  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    name: "",
    password: ""
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleSignupChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const signupSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:4444/api/patients/signup",
        signupData
      );

      alert("Signup Successful");
      setActive(false);

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const loginSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/patients/login",
        loginData,
        { withCredentials: true }
      );

      alert("Login Successful");

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (

    <div className="auth-body">

      <div className={`container ${active ? "active" : ""}`}>

        {/* SIGN UP */}

        <div className="form-container sign-up-container">

          <form onSubmit={signupSubmit}>

            <h2>Create Patient Account</h2>

            <input
              name="name"
              placeholder="Full Name"
              onChange={handleSignupChange}
            />

            <input
              name="username"
              placeholder="Username"
              onChange={handleSignupChange}
            />

            <input
              name="email"
              placeholder="Email"
              onChange={handleSignupChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleSignupChange}
            />

            <button>Sign Up</button>

          </form>

        </div>

        {/* LOGIN */}

        <div className="form-container sign-in-container">

          <form onSubmit={loginSubmit}>

            <h2>Patient Login</h2>

            <input
              name="email"
              placeholder="Email"
              onChange={handleLoginChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleLoginChange}
            />

            <button>Login</button>

          </form>

        </div>

        {/* OVERLAY */}

        <div className="overlay-container">

          <div className="overlay">

            <div className="overlay-panel overlay-left">

              <h2>Welcome Back!</h2>

              <p>Login to access your health dashboard</p>

              <button
                className="ghost"
                onClick={() => setActive(false)}
              >
                Sign In
              </button>

            </div>

            <div className="overlay-panel overlay-right">

              <h2>New Patient?</h2>

              <p>Create your health monitoring account</p>

              <button
                className="ghost"
                onClick={() => setActive(true)}
              >
                Sign Up
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}