import Popup from "reactjs-popup";
import { X } from "lucide-react";

export default function Cardview({ title, subtitle, popupContent }) {
  return (
    <div className="cardview-wrapper">
      <Popup
      className="cardview-popup"
      overlayClassName="cardview-popup-overlay"
      trigger={
          <button type="button" className="cardview-trigger">
            <div className="cardview-card">
              <h3 className="cardview-title">{title}</h3>
              <h4 className="cardview-subtitle">{subtitle}</h4>
            </div>
          </button>
        }
        modal
        nested
      >
        {(close) => (
          <div className="cardview-modal">
            <div className="cardview-modal-body">
              {popupContent || title}
            </div>
            <button
              type="button"
              onClick={() => close()}
              className="cardview-close-btn"
              aria-label="Tutup popup"
            >
            <X size={18} />
            </button>
          </div>
        )}
      </Popup>
    </div>
  );
}