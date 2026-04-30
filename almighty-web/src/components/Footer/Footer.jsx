import React from 'react';
import '../Styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <img src="/logo.png" alt="ALmighTy Logo" className="footer-logo" />
        </div>

        <div className="footer-center">
          <a href="/privacy" className="footer-link">개인정보처리방침</a>
          <span className="divider"></span>
          <a href="/terms" className="footer-link">이용약관</a>
        </div>

        <div className="footer-right">
          <p className="copyright">© 2026 ALmighTy. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;