import React, { useState } from 'react'

// --- CSS-in-JS styles for dark theme and glowing button ---
const styles = `
.form-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  background: linear-gradient(135deg, #232526 0%, #414345 100%);
  padding: 40px 30px;
  border-radius: 18px;
  box-shadow: 0 8px 32px 0 rgba(0,0,0,0.45);
  max-width: 350px;
  margin: 60px auto;
  border: 1px solid #333;
}
.form-container input {
  width: 100%;
  padding: 12px 14px;
  border: none;
  border-radius: 8px;
  background: #23272f;
  color: #f1f5f9;
  font-size: 1rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.10);
  transition: box-shadow 0.2s, background 0.2s;
  outline: none;
}
.form-container input:focus {
  background: #18181b;
  box-shadow: 0 0 0 2px #6366f1;
}
.glow-btn {
  padding: 12px 32px;
  background: linear-gradient(90deg, #6366f1 0%, #818cf8 100%);
  color: #fff;
  border: none;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 0 18px 4px #6366f1, 0 2px 8px rgba(0,0,0,0.18);
  transition: box-shadow 0.3s, background 0.2s;
  position: relative;
  z-index: 1;
  letter-spacing: 1px;
  text-shadow: 0 2px 8px #0008;
}
.glow-btn:hover, .glow-btn:focus {
  background: linear-gradient(90deg, #818cf8 0%, #6366f1 100%);
  box-shadow: 0 0 40px 12px #818cf8, 0 2px 12px rgba(0,0,0,0.22);
}
body {
  background: radial-gradient(ellipse at top left, #232526 60%, #18181b 100%) !important;
}
`;

if (typeof document !== "undefined" && !document.getElementById("control-dark-css")) {
  const style = document.createElement("style");
  style.id = "control-dark-css";
  style.innerHTML = styles;
  document.head.appendChild(style);
}

const control = () => {
    let [input , setInput] = useState("")
    let [email , setEmail] = useState("")
    let [password , setPassword] = useState("")

    let handleEnter = (()=>{
     console.log(input)
     setInput("")
     console.log(email)
     setEmail("")
     console.log(password)
     setPassword("")
    })
    
  return (
    <div className="form-container">
         <div className="form-heading">Control</div>
      <input type="text" name="" id="" onChange={(e)=> setInput(e.target.value)} value={input} placeholder="Enter Name"/>
      <input type="email" name="" id="" onChange={(e)=> setEmail(e.target.value)} value={email} placeholder="Enter Email"/>
      <input type="password" name="" id="" onChange={(e)=> setPassword(e.target.value)} value={password} placeholder="Enter Password"/>
      <button className="glow-btn" onClick={handleEnter}>Enter</button>
    </div>
  )
}

export default control