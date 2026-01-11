import React, { useState, useEffect } from 'react';
import questionsData from '../data/questions.json';
import './Quiz.css';

interface QuizProps {
  onComplete: (code: string) => void;
}

// Type for the new question structure
interface QuestionOption {
  text: string;
  weights: Record<string, number>;
}

interface Question {
  id: number;
  question: string;
  options: QuestionOption[];
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Accumulate scores for each axis
  const [scores, setScores] = useState<Record<string, number>>({
    S: 0, C: 0, I: 0, R: 0, D: 0, P: 0,
    J: 0, F: 0, N: 0, W: 0, T: 0, E: 0,
    M: 0, X: 0
  });
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Shuffle questions on mount
  useEffect(() => {
    const shuffled = [...(questionsData as unknown as Question[])].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, []);

  if (shuffledQuestions.length === 0) return <div>Loading...</div>;

  const currentQuestion = shuffledQuestions[currentIndex];

  const handleSelect = (weights: Record<string, number>, idx: number) => {
    if (selectedOption !== null) return;

    setSelectedOption(idx);

    setTimeout(() => {
      // Update scores based on weights
      const newScores = { ...scores };
      Object.entries(weights).forEach(([axis, value]) => {
        newScores[axis] = (newScores[axis] || 0) + value;
      });
      setScores(newScores);

      if (currentIndex < shuffledQuestions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        // Calculate final code
        const axes = [
          ["S", "C"], ["I", "R"], ["D", "P"], ["J", "F"], ["N", "W"], ["T", "E"], ["M", "X"]
        ];

        const resultCode = axes.map(([a, b]) => {
          return (newScores[a] || 0) >= (newScores[b] || 0) ? a : b;
        }).join('');

        onComplete(resultCode);
      }
      setSelectedOption(null);
    }, 400);
  };

  const progress = ((currentIndex + 1) / shuffledQuestions.length) * 100;

  return (
    <div className="quiz-page">
      {/* Background Animations */}
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>

      <div className="quiz-header">
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}>
            <div className="progress-glow"></div>
          </div>
        </div>
        <div className="question-counter">
          <span className="current">{String(currentIndex + 1).padStart(2, '0')}</span>
          <span className="separator">/</span>
          <span className="total">{shuffledQuestions.length}</span>
        </div>
      </div>

      <div className="question-card">
        <h2 className="question-text" id={`question-${currentIndex}`}>{currentQuestion.question}</h2>
      </div>

      <div
        className="options-container"
        role="radiogroup"
        aria-labelledby={`question-${currentIndex}`}
      >
        {currentQuestion.options.map((opt, idx) => (
          <button
            key={`${currentIndex}-${idx}`}
            className={`option-button glow-effect ${selectedOption === idx ? 'selected' : ''}`}
            onClick={() => handleSelect(opt.weights, idx)}
            role="radio"
            aria-checked={selectedOption === idx}
            tabIndex={selectedOption === idx || selectedOption === null && idx === 0 ? 0 : -1}
          >
            <span className="option-text">{opt.text}</span>
          </button>
        ))}
      </div>    </div>
  );
};

export default Quiz;
