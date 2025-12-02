import React from "react";
import Exercise1 from "./exercises/Exercise1";
import Exercise2 from "./exercises/Exercise2";
import Exercise3 from "./exercises/Exercise3";
import Exercise4 from "./exercises/Exercise4";
import Exercise5 from "./exercises/Exercise5";
import Exercise6 from "./exercises/Exercise6";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>🎯 All Exercises</h1>

      <div style={{ marginBottom: "50px" }}>
        <h2>Exercise 1</h2>
        <Exercise1 />
      </div>

      <div style={{ marginBottom: "50px" }}>
        <h2>Exercise 2</h2>
        <Exercise2 />
      </div>

      <div style={{ marginBottom: "50px" }}>
        <h2>Exercise 3</h2>
        <Exercise3 />
      </div>

      <div style={{ marginBottom: "50px" }}>
        <h2>Exercise 4</h2>
        <Exercise4 />
      </div>

      <div style={{ marginBottom: "50px" }}>
        <h2>Exercise 5</h2>
        <Exercise5 />
      </div>

      <div style={{ marginBottom: "50px" }}>
        <h2>Exercise 6</h2>
        <Exercise6 />
      </div>
    </div>
  );
}

export default App;
