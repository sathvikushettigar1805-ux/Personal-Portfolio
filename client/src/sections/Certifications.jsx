import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import CertificationCard from '../components/CertificationCard';
import CertificateViewer from '../components/CertificateViewer';
import { CERTIFICATIONS } from '../constants';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/certifications.css';

function Certifications() {
  const [ref, isVisible] = useScrollReveal();
  const [activeCert, setActiveCert] = useState(null); // { title, images } | null

  const handleView = (title, images) => {
    setActiveCert({ title, images });
  };

  const handleClose = () => {
    setActiveCert(null);
  };

  return (
    <section
      id="certifications"
      className={`section section-alt reveal ${isVisible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <SectionHeading
          title="Certifications & Achievements"
          subtitle="Courses and credentials I've completed"
        />

        <div className="cert-grid">
          {CERTIFICATIONS.map((cert) => (
            <CertificationCard
              key={cert.title}
              title={cert.title}
              issuer={cert.issuer}
              certificates={cert.certificates}
              onView={handleView}
            />
          ))}
        </div>
      </div>

      {activeCert && (
        <CertificateViewer
          title={activeCert.title}
          images={activeCert.images}
          onClose={handleClose}
        />
      )}
    </section>
  );
}

export default Certifications;