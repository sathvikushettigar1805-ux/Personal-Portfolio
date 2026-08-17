import { useEffect, useState } from 'react';

function CertificateViewer({ title, images, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultiple = images.length > 1;

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose, hasMultiple, images.length]);

  // Prevent background scroll while modal is open
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Only close if the click was on the overlay itself, not the modal content
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);

  return (
    <div
      className="cert-modal-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} certificate viewer`}
    >
      <div className="cert-modal">
        <button
          className="cert-modal-close"
          onClick={onClose}
          aria-label="Close certificate viewer"
        >
          &times;
        </button>

        <h3 className="cert-modal-title">{title}</h3>

        <div className="cert-modal-image-wrap">
          {hasMultiple && (
            <button
              className="cert-modal-nav cert-modal-nav-prev"
              onClick={goPrev}
              aria-label="Previous certificate image"
            >
              &#8249;
            </button>
          )}

          <img
            src={images[currentIndex]}
            alt={`${title} certificate ${hasMultiple ? `(page ${currentIndex + 1} of ${images.length})` : ''}`}
            className="cert-modal-image"
          />

          {hasMultiple && (
            <button
              className="cert-modal-nav cert-modal-nav-next"
              onClick={goNext}
              aria-label="Next certificate image"
            >
              &#8250;
            </button>
          )}
        </div>

        {hasMultiple && (
          <p className="cert-modal-counter">
            {currentIndex + 1} / {images.length}
          </p>
        )}
      </div>
    </div>
  );
}

export default CertificateViewer;