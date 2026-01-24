import "./Modal.css";

const Modal = ({ showUpdate, setShowUpdate, children }) => {
 

  return (
    <div className="modalOverlay">
        {children}
    </div>
  );
};

export default Modal;
