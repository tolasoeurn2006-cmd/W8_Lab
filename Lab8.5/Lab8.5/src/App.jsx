import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import TogglePage from "./pages/TogglePage";
import ModalPage from "./pages/ModalPage";
import JokePage from "./pages/JokePage";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ textAlign: "center", margin: "20px" }}>
        <Link to="/">Toggle</Link> |{" "}
        <Link to="/modal">Modal</Link> |{" "}
        <Link to="/jokes">Jokes</Link>
      </nav>

      <Routes>
        {/* ✅ Fill path + element */}
        <Route path="/" element={<TogglePage />} />
        <Route path="/modal" element={<ModalPage />} />
        <Route path="/jokes" element={<JokePage />} />
      </Routes>
    </BrowserRouter>
  );
}