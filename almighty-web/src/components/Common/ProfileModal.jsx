import React, { useState } from 'react';
import '../Styles/ProfileModal.css';

const ProfileModal = ({ isOpen, onClose, userDiscord, pubgData, onRefresh }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  if (!isOpen) return null;

  const handleRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    if (onRefresh) await onRefresh();
    setTimeout(() => setIsRefreshing(false), 5000);
  };

  const stats = pubgData || {
    tier: "PLATINUM", subTier: "II", rp: 2820,
    wins: 18, top10s: 37, matches: 40, winRate: "45.0%",
    avgKda: "6.30", avgDamage: "431.3",
    recent: { avgRank: 3.4, avgKda: 5.1, avgDamage: 380.5, history: [1, 5, 2, 10, 3, 1, 8, 2, 4, 1] }
  };

  return (
    <div className="profile-modal-overlay" onClick={onClose}>
      <div className="profile-modal-container" onClick={(e) => e.stopPropagation()}>

        <button className="modal-close-x" onClick={onClose}>&times;</button>

        <div className="profile-modal-inner">
          <header className="profile-header">
            <div className="user-info-group">
              <div className="avatar-box">
                <img src={userDiscord?.avatarUrl || "https://via.placeholder.com/60"} alt="Avatar" />
              </div>
              <h1 className="user-name">{userDiscord?.nickname || "User"}</h1>
              <button
                className={`refresh-btn ${isRefreshing ? 'loading' : ''}`}
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <i className={`fas fa-sync-alt ${isRefreshing ? 'fa-spin' : ''}`}></i>
              </button>
            </div>
          </header>

          <nav className="modal-nav">
            <div className="nav-group">
              <button className="tab-btn active">일반</button>
              <button className="tab-btn">경쟁</button>
            </div>
            <div className="nav-group mode-tabs">
              <button className="mode-btn"><i className="fas fa-user"></i> 솔로</button>
              <button className="mode-btn"><i className="fas fa-user-friends"></i> 듀오</button>
              <button className="mode-btn active"><i className="fas fa-users"></i> 스쿼드</button>
            </div>
            <div className="nav-group">
              <button className="view-btn active">TPP</button>
              <button className="view-btn">FPP</button>
            </div>
          </nav>

          <main className="modal-main-content">
            <div className="tier-and-stats">
              <section className="tier-box">
                <div className="tier-medal">
                  <img src="https://dummyimage.com/120x120/555/fff" alt="Tier" />
                </div>
                <div className="tier-text">
                  <h2>{stats.tier} {stats.subTier}</h2>
                  <p>{stats.rp.toLocaleString()} RP</p>
                </div>
              </section>
            </div>

            <section className="stats-grid">
              <div className="stat-card"><span>승리</span><strong>{stats.wins}</strong></div>
              <div className="stat-card"><span>TOP 10</span><strong>{stats.top10s}</strong></div>
              <div className="stat-card"><span>매치</span><strong>{stats.matches}</strong></div>
              <div className="stat-card"><span>승률</span><strong>{stats.winRate}</strong></div>
              <div className="stat-card"><span>평균 KDA</span><strong className="highlight">{stats.avgKda}</strong></div>
              <div className="stat-card"><span>평균 딜량</span><strong className="highlight">{stats.avgDamage}</strong></div>
            </section>

            <section className="recent-section">
              <h3 className="sub-title">RECENT 10 MATCHES</h3>
              <div className="recent-bar">
                <div className="rec-item"><span>평균 순위</span><strong>{stats.recent.avgRank}</strong></div>
                <div className="rec-item"><span>평균 KDA</span><strong className="highlight">{stats.recent.avgKda}</strong></div>
                <div className="rec-item"><span>평균 딜량</span><strong className="highlight">{stats.recent.avgDamage}</strong></div>
                <div className="match-dots">
                  {stats.recent.history.map((rank, i) => (
                    <span key={i} className={`dot rank-${rank <= 3 ? 'high' : 'low'}`}>{rank}</span>
                  ))}
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;