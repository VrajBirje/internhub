// components/company/modals/DeleteConfirmationModal.tsx
import React from "react";
import { AlertTriangle } from "lucide-react";
import "../../../assets/styles/DeleteConfirmationModal.scss";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  loading?: boolean;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  loading = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content delete-modal">
        <div className="modal-icon">
          <AlertTriangle size={48} />
        </div>
        
        <h2>{title}</h2>
        <p>{message}</p>
        
        <div className="modal-actions">
          <button 
            onClick={onClose} 
            className="btn-cancel"
            disabled={loading}
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm} 
            className="btn-delete"
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;