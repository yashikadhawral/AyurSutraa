// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )


// import React from "react"
// import ReactDOM from "react-dom/client"

// const root = document.getElementById("root")

// ReactDOM.createRoot(root).render(
//   <h1 style={{ color: "green", textAlign: "center" }}>
//     🌿 Hello from React is LIVE!
//   </h1>
// )

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// import './index.css'; // optional

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
