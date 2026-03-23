import React, { useState } from "react";
import DeleteModal from "../components/Modal/DeleteModal";

export default function ModalPage() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button onClick={() => setShow(true)}>Open Modal</button>

      <DeleteModal
        isVisible={show}
        onClose={() => setShow(false)}
        onConfirm={() => {
          alert("Deleted!");
          setShow(false);
        }}
      />
    </div>
  );
}