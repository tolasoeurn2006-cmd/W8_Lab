import React, { useState } from "react";
import JokeList from "./components/JokeList/JokeList";

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  const jokes = [
    { id: 1, text: "Why do programmers hate bugs? Because they take too long to debug!" },
    { id: 2, text: "Why did the computer go to sleep? Because it had too many tabs open!" },
    { id: 3, text: "Why do Java developers wear glasses? Because they don’t C#!" }
  ];

  // ✅ function passed to child
  const handleSelect = (id) => {
    setSelectedId(id);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Select the Best Joke 😂</h2>

      <JokeList jokes={jokes} onSelect={handleSelect} />

      <h3>Selected Joke ID: {selectedId}</h3>
    </div>
  );
}