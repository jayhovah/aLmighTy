import React, { useState, useEffect, useRef } from 'react';
import ProfileModal from '../Common/ProfileModal';
import MenuModal from '../Common/MenuModal';
import MyHomepyModal from '../Common/MyHomepyModal';

import '../Styles/Header.css';
import '../Styles/ProfileModal.css';
import '../Styles/Visual.css';
import '../Styles/MenuModal.css';
import '../Styles/MyHomepyModal.css';
import { FaDiscord } from 'react-icons/fa';

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isHomepyOpen, setIsHomepyOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("discord_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const CLIENT_ID = "1495335579762823319";
  const REDIRECT_URI = encodeURIComponent("http://localhost:5000/auth/discord/callback");
  const DISCORD_AUTH_URL = `https://discord.com/api/oauth2/authorize?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=code&scope=identify`;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nickname = params.get('nickname');
    const avatarUrl = params.get('avatar');

    if (nickname && avatarUrl) {
      const newUser = { nickname, avatarUrl };
      setUser(newUser);
      localStorage.setItem("discord_user", JSON.stringify(newUser));
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleProfileClick = () => {
    if (!user) {
      window.location.href = DISCORD_AUTH_URL;
    } else {
      setIsDropdownOpen(!isDropdownOpen);
    }
  };

  const confirmLogout = () => {
    localStorage.removeItem("discord_user");
    setUser(null);
    setIsLogoutModalOpen(false);
    setIsDropdownOpen(false);
    window.location.href = "/";
  };

  return (
    <>
      <header className="header">
        <div className="hero-background"></div>
        <div className="top-line"></div>
        <div className="header-container">
          <div className="user-menu-group" ref={dropdownRef}>
            <button onClick={handleProfileClick} className="btn btn-left profile-btn">
              <span className="icon-wrapper">
                {user && user.avatarUrl ? (
                  <img src={user.avatarUrl} alt="Discord Profile" className="profile-img" />
                ) : (
                  <FaDiscord className="discord-icon" />
                )}
              </span>
              <span className="text">
                {user ? user.nickname : "DISCORD"}
              </span>
              {user && (
                <i className={`fa-solid fa-chevron-down arrow-icon ${isDropdownOpen ? 'open' : ''}`}
                  style={{ marginLeft: '8px', fontSize: '10px', transition: 'transform 0.3s' }}>
                </i>
              )}
            </button>
            {user && isDropdownOpen && (
              <ul className="dropdown-menu">
                <li onClick={() => { setIsHomepyOpen(true); setIsDropdownOpen(false); }}>
                  <i className="fa-solid fa-house-user"></i> 나의 홈피
                </li>
                <li onClick={() => { setIsProfileOpen(true); setIsDropdownOpen(false); }}>
                  <i className="fa-solid fa-chart-line"></i> 내 프로필
                </li>
                <li onClick={() => { setIsLogoutModalOpen(true); setIsDropdownOpen(false); }} className="logout-item">
                  <i className="fa-solid fa-right-from-bracket"></i> 로그아웃
                </li>
              </ul>
            )}
          </div>

          <div className="logo-tab">
            <div className="curve curve-left"></div>
            <div className="curve curve-right"></div>
            <div className="logo">
              <img src="/logo.png" alt="Logo" />
            </div>
          </div>
          <button className="btn btn-right" onClick={() => setIsModalOpen(true)}>
            <span className="text">MENU</span>
            <div className="hamburger">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </header>

      <div className="floating-label">
        <span className="text">KAKAO PUBG</span>
      </div>

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        userDiscord={user}
      />

      <MenuModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <MyHomepyModal
        isOpen={isHomepyOpen}
        onClose={() => setIsHomepyOpen(false)}
        user={user}
      />

      {isLogoutModalOpen && (
        <div className="custom-modal-overlay" onClick={() => setIsLogoutModalOpen(false)}>
          <div className="custom-modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>로그아웃</h3>
            <p>정말로 로그아웃 하시겠습니까?</p>
            <div className="modal-actions">
              <button className="confirm-btn" onClick={confirmLogout}>확인</button>
              <button className="cancel-btn" onClick={() => setIsLogoutModalOpen(false)}>취소</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;