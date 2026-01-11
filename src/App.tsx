import React, { useState } from 'react';
import Intro from './pages/Intro';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import HelpPopup from './components/HelpPopup';

const App: React.FC = () => {
    const [page, setPage] = useState<'intro' | 'quiz' | 'result'>('intro');
    const [results, setResults] = useState<string>('');

    const startTest = () => setPage('quiz');
    const showResult = (code: string) => {
        setResults(code);
        setPage('result');
    };
    const restart = () => {
        setResults('');
        setPage('intro');
    };

    return (
        <div className="app-container">
            <HelpPopup currentPage={page} />
            {page === 'intro' && <Intro onStart={startTest} />}
            {page === 'quiz' && <Quiz onComplete={showResult} />}
            {page === 'result' && <Result code={results} onRestart={restart} />}
        </div>
    );
};

export default App;
