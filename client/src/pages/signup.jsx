// import React from "react";
// import "./Signup.css";
// import signupImage from "../assets/ayurveda.png"; // your right side background image
// import logo from "../assets/Ayurlogo.png"; // your logo

// function Signup() {
//   return (
//     <div className="signup-container">
//       <div className="signup-left">
//         <div className="signup-header">
//           <img src={logo} alt="AyurSutra Logo" className="logo" />
//           {/* <h1 className="brand-name">AyurSutra</h1> */}
//         </div>

//         <h2 className="title">-- Signup as a Medical Professional</h2>
//         <h3 className="subtitle">Get Started Now</h3>

//         <form className="signup-form">
//           <label>Name</label>
//           <input type="text" placeholder="Enter your name" />

//           <label>Email address</label>
//           <input type="email" placeholder="Enter your email" />

//           <label>Password</label>
//           <input type="password" placeholder="Enter your password" />

//           <div className="checkbox-container">
//             <input type="checkbox" />
//             <span>
//               I agree to the <a href="#">terms & policy</a>
//             </span>
//           </div>

//           <button type="submit" className="btn">
//             Signup
//           </button>
//         </form>

//         <div className="divider">Or</div>

//         <div className="social-buttons">
//           <button className="social-btn">
//             <img
//               src="https://www.svgrepo.com/show/355037/google.svg"
//               alt="Google"
//             />
//             Sign in with Google
//           </button>
//           <button className="social-btn">
//             <img
//               src="https://www.svgrepo.com/show/303128/apple-logo.svg"
//               alt="Apple"
//             />
//             Sign in with Apple
//           </button>
//         </div>

//         <p className="signup-link">
//           Have an account? <a href="#">Login</a>
//         </p>
//       </div>

//       <div className="signup-right">
//         <img src={signupImage} alt="Ayurveda" />
//       </div>
//     </div>
//   );
// }

// export default Signup;


import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", formData);
      setMessage(res.data.message || "Signup successful!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error during signup");
    }
  };

  return (
    <div className="signup-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />
        <button type="submit">Signup</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default Signup;
