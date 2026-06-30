"use client";
import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";

const ImageModal = ({ image, onClose }) => {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return createPortal(
    <div className="portfolio-lightbox-overlay" onClick={onClose}>
      <button className="portfolio-lightbox-close" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
      <div
        className="portfolio-lightbox-content"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={`Portfolio image ${image.id}`}
          className="portfolio-lightbox-image"
        />
      </div>
    </div>,
    document.body
  );
};

export default ImageModal;
