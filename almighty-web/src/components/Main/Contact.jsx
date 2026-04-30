import React from 'react';
import Footer from '../Footer/Footer';
import '../Styles/Contact.css';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-content-wrapper">
        <div className="contact-header">
          <h1 className="contact-title">고객지원</h1>
          <p className="contact-desc">
            ALmighTy는 유저의 문의에 늘 최선을 다하며 힘쓰고 있습니다.<br />
            몇가지 정보를 입력해 주시면 가장 적합한 해결 방법을 알려 드립니다.<br />
            디스코드, 트위터 등을 통해 문의해 주세요.
          </p>
        </div>

        <div className="info-box-container">
          <div className="info-box">
            <span className="info-label">Discord </span>
            <strong className="info-value">@MonkiMago</strong>
          </div>
          <div className="divider"></div>
          <div className="info-box">
            <span className="info-label">Twitter </span>
            <strong className="info-value">@jay_eitch</strong>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
};

export default Contact;