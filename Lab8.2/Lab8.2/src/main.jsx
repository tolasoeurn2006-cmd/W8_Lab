import React, { useState } from "react";
import DeleteModal from "./components/Modal/DeleteModal";

export default function Main() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Delete Modal Example</h2>

      <button onClick={() => setShowModal(true)}>
        Open Delete Dialog
      </button>

      <DeleteModal
        isVisible={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={() => {
          alert("Item deleted!");
          setShowModal(false);
        }}
      />
    </div>
  );
}