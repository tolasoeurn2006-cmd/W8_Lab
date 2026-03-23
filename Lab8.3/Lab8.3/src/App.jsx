import React, { useState } from "react";

export default function AsyncCounter() {
  const [count, setCount] = useState(0);

  // ✅ FIXED increment
  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  // Test multiple updates
  const incrementTwice = () => {
    increment();
    increment();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Count: {count}</h2>

      <button onClick={increment}>+1</button>
      <button onClick={incrementTwice}>+2 (test)</button>
    </div>
  );
}