import React from "react";
import JokeItem from "./JokeItem";

export default function JokeList({ jokes, onSelect }) {
  return (
    <div>
      {jokes.map((joke) => (
        <JokeItem
          key={joke.id}
          joke={joke}
          onSelect={onSelect} // pass function down
        />
      ))}
    </div>
  );
}