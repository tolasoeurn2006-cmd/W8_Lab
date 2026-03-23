import React, { useState } from "react";
import "./App.css";

export default function ToggleBox() {
  const [isActive, setIsActive] = useState(false);

  // ✅ handleToggle function
  const handleToggle = () => {
    setIsActive(!isActive); // toggle true/false
  };

  return (
    <div className="toggle-container">
      <div className={`box ${isActive ? "active" : ""}`}>
        {isActive ? "Active" : "Inactive"}
      </div>

      <button onClick={handleToggle}>
        Toggle
      </button>
    </div>
  );
}