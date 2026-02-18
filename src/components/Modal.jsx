import "../styles/css/Modal.css";

const Modal = ({ isOpen, message, onClose, autoCloseDelay }) => {
    if (!isOpen) return null;
  
    const isError = Array.isArray(message);
  
    return (
      <div className="modal-overlay">
        <div className="modal">
          <header className="modal__header">
            <h2>{isError ? "Form error" : "Success"}</h2>
            <button onClick={onClose} className="modal__header__close">✕</button>
          </header>
  
          <div className="modal__content">
            {isError ? (
              <>
                <p className="modal__content__title">Please fill the following fields :</p>
                <ul>
                  {message.map((field) => (
                    <li key={field}>
                      {field.replace("_", " ")}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p>{message}</p>
            )}
          </div>
        </div>
      </div>
    );
  };
  
  export default Modal;
  