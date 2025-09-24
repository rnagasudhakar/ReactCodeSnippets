import * as React from "react";

export const Modal = ({ children, closeButton }) => {
  const [showModal, setShowModal] = React.useState(false);

  const modalRef = React.useRef();

  React.useEffect(() => {
    setShowModal(true);
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      setShowModal(false);
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setShowModal(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setShowModal(false);
    }
  };

  return showModal ? (
    <div className="backdrop">
      <div className="modalConatiner" ref={modalRef}>
        {closeButton && (
          <button
            className="closeButton"
            aria-label="Close modal"
            onClick={() => setShowModal(false)}
          >
            &times;
          </button>
        )}
        {children}
      </div>
    </div>
  ) : null;
};
