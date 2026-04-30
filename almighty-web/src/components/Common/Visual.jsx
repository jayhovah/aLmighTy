import React, { useState, useEffect } from 'react';
import '../Styles/Visual.css';

const Visual = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="visual-section">
      {/* 배경 미디어 (영상 혹은 이미지) */}
      {/* <video autoPlay loop muted playsInline className="visual-media">
        <source src="/videos/main_bg.mp4" type="video/mp4" />
      </video> */}
      {/*{ 이미지일 (위의 video 태그 대신 사용)} */}
      <img src="/background1.jpg" alt="visual" className="visual-media" />

      {/* 2. 오버레이 콘텐츠 */}
      <div className="visual-overlay">

        {/* 3. 하단 스크롤 가이드 (Volta Skai 스타일) */}
        <div className={`scroll-guide ${isScrolled ? 'hidden' : ''}`}>
          <span>SCROLL FOR MORE</span>
          <div className="scroll-line-wrapper">
            <div className="scroll-line"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Visual;