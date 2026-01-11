import { useState } from 'react';

export const useTestLogic = () => {
    const [answers, setAnswers] = useState<Record<string, number>>({
        "S/C": 0, "I/R": 0, "D/P": 0, "J/F": 0, "N/W": 0, "T/E": 0, "M/X": 0
    });

    const recordAnswer = (axis: string, value: string) => {
        // We assume the guide's mapping: 
        // Axis A/B -> A adds +1, B adds -1
        // For simplicity, let's just count the occurrences of each letter.
        // But since we have 4 questions per axis, we can just track the dominant one.
    };

    const calculateResultCode = (finalAnswers: string[]) => {
        // finalAnswers is an array of 28 selected values (e.g., ["S", "C", "S", ...])
        const counts: Record<string, number> = {};
        finalAnswers.forEach(ans => {
            counts[ans] = (counts[ans] || 0) + 1;
        });

        const axes = [
            ["S", "C"], ["I", "R"], ["D", "P"], ["J", "F"], ["N", "W"], ["T", "E"], ["M", "X"]
        ];

        return axes.map(([a, b]) => {
            return (counts[a] || 0) >= (counts[b] || 0) ? a : b;
        }).join('');
    };

    return { calculateResultCode };
};
