import { useState } from 'react';
import './CookieBanner.css';

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(() => {
    try {
      return !localStorage.getItem('cookieConsent');
    } catch {
      return false;
    }
  });

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setShowBanner(false);
  };

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-content">
        <p>
          We use cookies to improve your browsing experience. Read our{' '}
          <a href="/privacy-policy">Privacy Policy</a> to learn more.
        </p>
        <div className="cookie-buttons">
          <button className="btn-accept" onClick={handleAccept}>
            Accept All
          </button>
          <button className="btn-reject" onClick={handleReject}>
            Reject
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;