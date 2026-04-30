import React, { useState } from 'react';
import '../Styles/MenuModal.css';

const MenuModal = ({ isOpen, onClose }) => {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  if (!isOpen) return null;

  const menuData = [
    { name: 'About', img: '/glitch_1.jpg' },
    { name: 'Notice', img: '/glitch_2.jpg' },
    { name: 'Gallery', img: '/glitch_3.jpg' },
    { name: 'Members', img: '/glitch_4.jpg' },
    { name: 'Events', img: '/glitch_5.jpg' },
  ];

  const bottomLinks = [
    'KAKAO PUBG', 'CHZZK', 'YOUTUBE', 'DISCORD'
  ];

  return (
    <div className="menu-modal-overlay" onClick={onClose}>
      <div className="menu-modal-container" onClick={(e) => e.stopPropagation()}>

        <button className="menu-close-x" onClick={onClose}>&times;</button>

        <div className="menu-layout">
          <div className="menu-left">
            <div className="brand-logo">
              <span>C L A N</span>
              <h1>ALMIGHTY</h1>
            </div>
            <div className="sales-info">
              <h2>Clan info</h2>
              <div className="contact-group">
                <h3>FOUNDED BY</h3>
                <p>MonkiMago</p>
                <p>2026.04.21</p>
              </div>
              <div className="contact-group">
                <h3>Support Team</h3>
                <p>@Hyun_YU91</p>
                <p>@Z1no_kr</p>
              </div>
            </div>
          </div>

          <div className="menu-center">
            <div className="glitch-box">
              <div key={hoveredIndex} className="glitch-img" style={{ backgroundImage: `url(${menuData[hoveredIndex].img})` }}>
                <div className="glitch-effect glitch-overlay1" style={{ backgroundImage: `url(${menuData[hoveredIndex].img})` }}></div>
                <div className="glitch-effect glitch-overlay2" style={{ backgroundImage: `url(${menuData[hoveredIndex].img})` }}></div>
                <div className="glitch-effect glitch-overlay3" style={{ backgroundImage: `url(${menuData[hoveredIndex].img})` }}></div>
              </div>
            </div>
          </div>

          <div className="menu-right">
            <ul className="main-menu-list">
              {menuData.map((item, index) => (
                <li key={index} onMouseEnter={() => setHoveredIndex(index)}>
                  <a href={`/${item.name.replace(/ /g, '-')}`} className="menu-link">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="bottom-links">
              {bottomLinks.map((link, index) => (
                <a key={index} href={`/${link.replace(/ /g, '-')}`} className="bottom-link">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuModal;