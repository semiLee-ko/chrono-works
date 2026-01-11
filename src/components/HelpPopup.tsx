import React, { useState } from 'react';
import './HelpPopup.css';

interface HelpPopupProps {
    currentPage?: 'intro' | 'quiz' | 'result';
}

const HelpPopup: React.FC<HelpPopupProps> = ({ currentPage = 'intro' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const buttonRef = React.useRef<HTMLButtonElement>(null);
    const modalRef = React.useRef<HTMLDivElement>(null);

    const togglePopup = () => {
        setIsOpen(!isOpen);
    };

    const closePopup = React.useCallback(() => {
        setIsOpen(false);
        // Return focus to button after modal closes
        setTimeout(() => buttonRef.current?.focus(), 0);
    }, []);

    // ESC key handler
    React.useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                closePopup();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, closePopup]);

    // Focus management - focus modal when opened
    React.useEffect(() => {
        if (isOpen && modalRef.current) {
            modalRef.current.focus();
        }
    }, [isOpen]);

    return (
        <>
            {/* Help Button */}
            <button
                ref={buttonRef}
                className={`help-button ${currentPage === 'quiz' ? 'help-button-quiz' : ''}`}
                onClick={togglePopup}
                aria-label="도움말"
            >
                <span className="help-icon">?</span>
            </button>

            {/* Overlay */}
            {isOpen && (
                <div className="help-overlay" onClick={closePopup}>
                    <div
                        ref={modalRef}
                        className={`help-popup ${isOpen ? 'show' : ''}`}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="popup-title"
                        tabIndex={-1}
                    >
                        {/* Drag indicator */}
                        <div className="popup-drag-indicator"></div>

                        <h2 className="popup-title" id="popup-title">안내</h2>

                        <div className="popup-content">
                            <div className="disclaimer-box">
                                <div className="disclaimer-icon">⚠️</div>
                                <div className="disclaimer-text">
                                    <h3>가볍게 즐겨주세요</h3>
                                    <p>
                                        이 테스트는 <strong>과학적 근거가 없는</strong> 재미로 보는 성향 분석입니다.
                                        결과를 너무 진지하게 받아들이지 마시고, 가벼운 마음으로 즐겨주세요!
                                    </p>
                                </div>
                            </div>

                            <div className="info-section">
                                <h4>💡 이용 방법</h4>
                                <ul>
                                    <li>42개의 질문에 솔직하게 답변해주세요</li>
                                    <li>정답은 없으니 편하게 선택하세요</li>
                                    <li>결과는 128가지 유형 중 하나로 나타납니다</li>
                                </ul>
                            </div>

                            <div className="info-section">
                                <h4>🌟 결과 확인</h4>
                                <ul>
                                    <li>당신에게 가장 적합한 시간대와 직업</li>
                                    <li>최고/최악의 타임라인 시나리오</li>
                                    <li>당신과 잘 맞는 유형, 안 맞는 유형</li>
                                </ul>
                            </div>
                        </div>

                        <div className="popup-copyright">
                            © 2026 CODA Creative. All rights reserved.
                        </div>

                        <button className="popup-close-button" onClick={closePopup}>
                            확인
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default HelpPopup;
