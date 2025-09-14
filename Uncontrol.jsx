import React, { useRef } from 'react'

// --- CSS-in-JS styles for dark theme and glowing button ---
const styles = `
.form-container {
  width: 100%;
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
.form-heading {
  color: #fff;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 18px;
  letter-spacing: 2px;
  text-align: center;
  text-shadow: 0 2px 8px #0008;
}
`;

if (typeof document !== "undefined" && !document.getElementById("uncontrol-dark-css")) {
  const style = document.createElement("style");
  style.id = "uncontrol-dark-css";
  style.innerHTML = styles;
  document.head.appendChild(style);
}

const uncontrol = () => {

    let input = useRef("")
    let email = useRef("")
    let password = useRef("")

    let handleEnter = (()=>{
        console.log(input.current.value);
        console.log(email.current.value);
        console.log(password.current.value);
    })

  return (
    <div className="form-container">
      <div className="form-heading">Uncontrol</div>
      <input type="text" name="" id="" ref={input} placeholder="Enter Name"/>
      <input type="email" name="" id="" ref={email} placeholder="Enter Email"/>
      <input type="password" name="" id="" ref={password} placeholder="Enter Password"/>
      <button className="glow-btn" onClick={handleEnter}>Enter</button>
    </div>
  )
}

export default uncontrol