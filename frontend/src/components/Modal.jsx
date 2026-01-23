import "./Modal.css";

const Modal = ({ showUpdate, setShowUpdate, children }) => {
 

  return (
    <div className="modalOverlay">
        <button className="closeBtn" onClick={(e)=>{
            e.preventDefault();
            setShowUpdate(false);
        }}>×</button>
        {children}
    </div>
  );
};

export default Modal;
