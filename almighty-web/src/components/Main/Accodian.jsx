import React, { useState } from 'react';
import '../Styles/Accodian.css';

const Accodian = () => {
  const [hoveredId, setHoveredId] = useState(null);

  // 데이터 구조 (나중에 API 연동 시 이 부분을 수정하세요)
  const items = [
    { id: 1, title: '이달의 스나이퍼', user: 'MonkiMago', tier: 'Grandmaster', video: 'https://www.w3schools.com/html/mov_bbb.mp4', youtube: 'https://youtube.com', memberId: 'user1' },
    { id: 2, title: '이달의 베스트 딜량', user: 'PUBGLover', tier: 'Master', video: 'https://www.w3schools.com/html/movie.mp4', youtube: 'https://youtube.com', memberId: 'user2' },
    { id: 3, title: '이달의 드라이버', user: 'DriveKing', tier: 'Diamond', video: 'https://www.w3schools.com/html/mov_bbb.mp4', youtube: 'https://youtube.com', memberId: 'user3' },
    { id: 4, title: '이달의 고기방패', user: 'ShieldMan', tier: 'Platinum', video: 'https://www.w3schools.com/html/movie.mp4', youtube: 'https://youtube.com', memberId: 'user4' },
    { id: 5, title: '이달의 이색무기', user: 'PanMaster', tier: 'Gold', video: 'https://www.w3schools.com/html/mov_bbb.mp4', youtube: 'https://youtube.com', memberId: 'user5' },
  ];

  return (
    <section className="weekly-section">
      <div className="section-bg-overlay"></div>

      <div className="weekly-content-container">

        {/* [좌측] 소개 텍스트 영역 */}
        <div className="side-intro-panel">
          <div className="text-group">
            <span className="label">HALL OF FAME</span>
            <h1 className="main-quote">
              We present shining, <br />
              moments as a gift.
            </h1>
            <p className="sub-description">
              가장 빛나는 순간을 기억합니다. <br />
              이번 달의 크리에이티브한 플레이어를 확인하세요.
            </p>
          </div>
        </div>

        {/* [우측] 아코디언 카드 그룹 */}
        <div className="accordion-group">
          {items.map((item) => (
            <div
              key={item.id}
              className={`accordion-slot ${hoveredId === item.id ? 'is-active' : ''}`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="vertical-label">| {item.title}</div>

              {/* 호버 시 펼쳐지는 컨텐츠 */}
              <div className="slot-inner-content">
                <div className="video-box" onClick={() => window.open(item.youtube, '_blank')}>
                  {hoveredId === item.id && (
                    <video src={item.video} autoPlay muted loop playsInline />
                  )}
                  <div className="play-hint">CLICK TO WATCH FULL CLIP</div>
                </div>

                <div className="user-meta">
                  <h3 className="category-title">{item.title}</h3>
                  <div className="profile-row">
                    <span className="tier-badge">{item.tier}</span>
                    <span
                      className="user-name-link"
                      onClick={() => window.location.href = `/members/${item.memberId}`}
                    >
                      {item.user}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accodian;