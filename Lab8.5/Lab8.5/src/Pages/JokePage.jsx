import React, { useState } from "react";
import JokeList from "../components/JokeList/JokeList";

export default function JokePage() {
  const [selectedId, setSelectedId] = useState(null);

  const jokes = [
    { id: 1, text: "Funny joke 1 😂" },
    { id: 2, text: "Funny joke 2 😂" },
    { id: 3, text: "Funny joke 3 😂" }
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <JokeList jokes={jokes} onSelect={setSelectedId} />
      <h3>Selected ID: {selectedId}</h3>
    </div>
  );
}