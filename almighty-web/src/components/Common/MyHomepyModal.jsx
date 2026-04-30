import React, { useState, useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import '../Styles/MyHomepyModal.css';

import { FaHome, FaBookOpen, FaUserFriends } from 'react-icons/fa';

const MyHomepyModal = ({ isOpen, onClose, user }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [mood, setMood] = useState('즐거움 ✨');
  const [profileDesc, setProfileDesc] = useState('');
  const [todayCount, setTodayCount] = useState(0);

  const nodeRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTodayCount(prev => prev + 1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProfileImgClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("선택된 프로필 이미지:", file.name);
    }
  };

  return (
    <div className="homepy-overlay">
      <Draggable nodeRef={nodeRef} handle=".homepy-handle">
        <div className="homepy-container glass-effect" ref={nodeRef}>
          <div className="homepy-handle">
            <span className="homepy-title">올마이티 &gt; 미니홈피 - {user?.nickname}</span>
            <button className="homepy-close" onClick={onClose}>×</button>
          </div>
          <div className="homepy-content-wrapper">
            <aside className="homepy-left glass-panel">
              <div className="profile-inner">
                <div className="today-stats">
                  <span className="stat-item">TODAY <em className="red">{todayCount}</em></span>
                  <span className="stat-separator">|</span>
                  <span className="stat-item">TOTAL 1234</span>
                </div>
                <div className="profile-img-area" onClick={handleProfileImgClick}>
                  <div className="profile-img-wrapper">
                    {user?.avatarUrl ? (
                      <img src={user.avatarUrl} alt="profile" />
                    ) : (
                      <div className="no-img">No Image</div>
                    )}
                  </div>
                  <div className="img-edit-badge">EDIT</div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                    accept="image/*"
                  />
                </div>
                <div className="mood-section">
                  <div className="mood-title">TODAY IS..</div>
                  <div className="select-with-arrow">
                    <select className="mood-select" value={mood} onChange={(e) => setMood(e.target.value)}>
                      <option>즐거움 ✨</option>
                      <option>슬픔 💧</option>
                      <option>심심 🥱</option>
                      <option>피곤 😫</option>
                    </select>
                  </div>
                </div>
                <textarea
                  className="profile-desc-area"
                  value={profileDesc}
                  onChange={(e) => setProfileDesc(e.target.value)}
                  placeholder="자기소개를 입력하세요."
                />
                <div className="profile-footer">
                  <div className="discord-user-badge">
                    <div className="d-avatar-wrapper">
                      <img src={user?.avatarUrl || "기본이미지주소"} alt="discord avatar" />
                      <div className="d-status-indicator online"></div>
                    </div>
                    <div className="d-info-wrapper">
                      <span className="d-name">{user?.nickname || 'UserName'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
            <main className="homepy-main glass-panel">
              <header className="main-header">
                <h2 className="room-title">{user?.nickname}님의 미니홈피</h2>
              </header>

              <div className="main-content-area no-scroll">
                {activeTab === 'home' && (
                  <div className="tab-view home-tab">
                    <div className="mini-room-box inner-panel">
                      <p>Mini Room Area</p>
                      <span className="desc-text">미니룸 꾸미기 준비 중..</span>
                    </div>
                    <div className="friends-say-box">
                      <h3>What friends say</h3>
                      <div className="say-input-row">
                        <input type="text" placeholder="유저에게 남기고 싶은 한마디!" />
                        <button className="say-submit">확인</button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'board' && (
                  <div className="tab-view board-tab placeholder-view">게시판 준비 중입니다.</div>
                )}

                {activeTab === 'guest' && (
                  <div className="tab-view guest-tab">방명록 영역 (수평 스크롤 방지 적용)</div>
                )}
              </div>
            </main>
            <nav className="homepy-tabs">
              <button
                className={`tab-item ${activeTab === 'home' ? 'active' : ''}`}
                onClick={() => setActiveTab('home')}
              >
                <FaHome className="tab-icon" />
                <span>홈</span>
              </button>
              <button
                className={`tab-item ${activeTab === 'board' ? 'active' : ''}`}
                onClick={() => setActiveTab('board')}
              >
                <FaBookOpen className="tab-icon" />
                <span>게시판</span>
              </button>
              <button
                className={`tab-item ${activeTab === 'guest' ? 'active' : ''}`}
                onClick={() => setActiveTab('guest')}
              >
                <FaUserFriends className="tab-icon" />
                <span>방명록</span>
              </button>
              <button className="tab-item disabled">다이어리</button>
              <button className="tab-item disabled">사진첩</button>
            </nav>

          </div>
        </div>
      </Draggable>
    </div>
  );
};

export default MyHomepyModal;