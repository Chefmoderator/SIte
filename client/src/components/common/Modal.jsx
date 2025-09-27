import React from "react";
import Button from "./Button"

const Modal = ({isOpen, onClose, children}) => {
    if (!isOpen) return null

    return (
        <div className="modal-overlay" onClick={onClose} style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "5px",
        minWidth: "300px",
        position: "relative"
      }}>
        <Button onClick={onClose} text="Закрыть" />
        {children}
      </div>
    </div>
  );
};

export default Modal;