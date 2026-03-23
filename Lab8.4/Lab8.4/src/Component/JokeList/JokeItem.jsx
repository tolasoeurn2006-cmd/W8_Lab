import React from "react";

export default function JokeItem({ joke, onSelect }) {
  return (
    <div
      className="joke-item"
      onClick={() => onSelect(joke.id)} // ✅ send ID to parent
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px",
        cursor: "pointer"
      }}
    >
      {joke.text}
    </div>
  );
}