import React from 'react';
import typeData from '../data/types.json';
import bestLivesData from '../data/bestLives.json';
import worstLivesData from '../data/worstLives.json';
import relationsData from '../data/relations.json';
import { getBestMatch, getWorstMatch } from '../utils/matchLogic';
import './Result.css';

interface ResultProps {
  code: string;
  onRestart: () => void;
}

const Result: React.FC<ResultProps> = ({ code, onRestart }) => {
  // Find the exact result from the 128-type list
  const results = (typeData as any[]);
  const personality = results.find(t => t.code === code) || results[0];

  // Access split data using code as key
  const bestLife = (bestLivesData as any)[code];
  const worstLife = (worstLivesData as any)[code];
  const bestCode = getBestMatch(code);
  const worstCode = getWorstMatch(code);
  const relations = (relationsData as any)[code];

  const bestPersonality = results.find(t => t.code === bestCode) || { name: "알 수 없는 유형" };
  const worstPersonality = results.find(t => t.code === worstCode) || { name: "알 수 없는 유형" };

  const renderStory = (text: string) => {
    if (!text) return null;
    return text.split('<br><br>').map((paragraph, index) => (
      <p key={index} className="story-paragraph">
        {paragraph.split('<br>').map((line, i, arr) => (
          <React.Fragment key={i}>
            {line}
            {i < arr.length - 1 && <br />}
          </React.Fragment>
        ))}
      </p>
    ));
  };

  return (
    <div className="result-page">
      <div className="result-header">
        <span className="result-label">TIME RECORD # {code}</span>
        <h1 className="job-title">{personality.name}</h1>
        <p className="job-desc">{personality.description}</p>

        {personality.traits && (
          <div className="traits-section">
            <h3 className="section-label">TRAIT ANALYSIS</h3>
            <ul className="traits-list">
              {personality.traits.map((trait: string, index: number) => (
                <li key={index} className="trait-item">{trait}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="info-cards">
        <div className="story-card best-life">
          <div className="card-header">
            <h3>BEST TIMELINE</h3>
            <span className="era-badge">{bestLife?.era}</span>
          </div>
          <p className="job-role">{bestLife?.job}</p>
          <div className="divider"></div>
          <div className="story-text">
            {renderStory(bestLife?.story)}
          </div>
        </div>

        <div className="story-card worst-life">
          <div className="card-header">
            <h3>WORST TIMELINE</h3>
            <span className="era-badge">{worstLife?.era}</span>
          </div>
          <p className="job-role">{worstLife?.job}</p>
          <div className="divider"></div>
          <div className="story-text">
            {renderStory(worstLife?.story)}
          </div>
        </div>
      </div>

      <div className="match-section">
        <div className="match-card">
          <h4>SOULMATE</h4>
          <span className="code-tag best">{bestCode}</span>
          <p className="match-name">{bestPersonality.name}</p>
          <p className="match-reason">{relations?.matchReason}</p>
        </div>
        <div className="match-card">
          <h4>NEMESIS</h4>
          <span className="code-tag worst">{worstCode}</span>
          <p className="match-name">{worstPersonality.name}</p>
          <p className="match-reason">{relations?.clashReason}</p>
        </div>
      </div>

      <button className="restart-button" onClick={onRestart}>
        다른 시간선 탐색하기
      </button>    </div>
  );
};

export default Result;
