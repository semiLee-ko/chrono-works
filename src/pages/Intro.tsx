import React, { useEffect } from 'react';
import { prepareRewardedAd, showRewardedAd } from '../utils/adManager';
import './Intro.css';

interface IntroProps {
  onStart: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  useEffect(() => {
    // Preload ad when component mounts
    prepareRewardedAd();
  }, []);

  const handleStart = async () => {
    // Show ad before starting
    const result = await showRewardedAd();
    if (result.rewarded) {
      onStart();
    } else {
      // Optional: Show alert if ad failed?
      // "Fail-open" logic in adManager might return true anyway for not-loaded.
      // If it returned false (failedToShow), we might want to alert, or just let them pass?
      // User didn't specify strict fail-close here, but requested logic "like civics-simulator".
      // civics-simulator handles failures internally mostly, but let's just respect the boolean.
      // If false (failed), we probably shouldn't start.
      // However, typical flow is to allow retry.
      // Let's assume onStart is only called on success.
      // Show custom alert if ad failed to load
      showCustomAlert('아직 광고를 로드하지 못했어요.\\n잠시 후 다시 시도해주세요.');
    }
  };

  // Custom alert function similar to civics-simulator
  const showCustomAlert = (message: string) => {
    const modal = document.createElement('div');
    modal.className = 'custom-alert-overlay';
    modal.innerHTML = `
      <div class="custom-alert" role="dialog" aria-modal="true" aria-labelledby="alert-title">
        <h2 id="alert-title" class="sr-only">알림</h2>
        <div class="alert-icon">⚠️</div>
        <div class="alert-message">${message.replace(/\\n/g, '<br>')}</div>
        <button class="alert-button" id="alertCloseBtn">확인</button>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);

    const closeBtn = document.getElementById('alertCloseBtn');
    const closeModal = () => {
      modal.classList.remove('show');
      setTimeout(() => modal.remove(), 300);
    };

    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  };

  return (
    <div className="intro-page">
      {/* Background Shapes */}
      <div className="shapes-layer">
        <div className="shape shape-orb"></div>
        <div className="shape shape-pyramid"></div>
        <div className="shape shape-cube"></div>
        <div className="shape shape-star"></div>
      </div>

      <div className="content-wrapper">
        <div className="title-section">
          <p className="subtitle">시공간을 넘는 다차원 매칭</p>
          <h1 className="main-title">
            <span className="title-line">CHRONO</span>
            <span className="title-line">WORKS</span>
          </h1>
          <p className="kr-title">인 력 사 무 소</p>
        </div>

        <div className="description-box">
          <p>당신과 딱 맞는 시간선과 직업.</p>
          <p>궁금하지 않으신가요?</p>
          <p>성향 분석을 통해 매칭을 시작합니다.</p>
        </div>

        <div className="action-area">
          <div className="ad-notice">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path d="M12 7V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="12" cy="17" r="1" fill="currentColor" />
            </svg>
            <span>광고 시청 후 성향분석이 바로 진행됩니다.</span>
          </div>
          <button className="start-button glow-effect" onClick={handleStart}>
            입장하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default Intro;
