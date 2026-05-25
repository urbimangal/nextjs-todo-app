import React from "react";
import { RxCross2 } from "react-icons/rx";

interface modalProps {
  modalOpen: boolean;
  setModalOpen: (open:boolean) => boolean | void;
  children:React.ReactNode
}

const Modal: React.FC<modalProps> = ({
  modalOpen,
  setModalOpen,
  children
}) => {
  return (
    <div className={`modal ${modalOpen ? "modal-open" : ""}`}>

      <div className="modal-box relative">

        {/* Close Button */}
        <label
          onClick={()=>setModalOpen(false)}
          className="btn btn-sm btn-circle absolute right-2 top-2"
        >
          <RxCross2 size={14} />
        </label>
        {children}
      </div>

    </div>
  );
};

export default Modal;