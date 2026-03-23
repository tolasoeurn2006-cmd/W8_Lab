import React from "react";
import "./DeleteModal.css";

export default function DeleteModal({ isVisible, onClose, onConfirm }) {
  return (
    <>
      {/* ✅ Show only when isVisible is true */}
      {isVisible && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Delete Confirmation</h3>
            <p>Are you sure you want to delete this item?</p>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={onClose}>
                Cancel
              </button>

              <button className="delete-btn" onClick={onConfirm}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}