function CertificationCard({ title, issuer, certificates, onView }) {
  const hasCertificates = certificates && certificates.length > 0;

  return (
    <div className="cert-card">
      <h3>{title}</h3>
      <p className="cert-issuer">{issuer}</p>

      {hasCertificates && (
        <button
          type="button"
          className="btn btn-outline cert-view-btn"
          onClick={() => onView(title, certificates)}
        >
          View Certificate
        </button>
      )}
    </div>
  );
}

export default CertificationCard;