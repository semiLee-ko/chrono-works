const flip = (char: string): string => {
    const map: Record<string, string> = {
        'S': 'C', 'C': 'S',
        'I': 'R', 'R': 'I',
        'D': 'P', 'P': 'D',
        'J': 'F', 'F': 'J',
        'N': 'W', 'W': 'N',
        'T': 'E', 'E': 'T',
        'M': 'X', 'X': 'M'
    };
    return map[char] || char;
};

export const getBestMatch = (myCode: string): string => {
    const partnerCode = myCode.split('');

    // 1. Flip behavior (상호보완)
    partnerCode[0] = flip(myCode[0]); // S <-> C
    partnerCode[1] = flip(myCode[1]); // I <-> R
    partnerCode[3] = flip(myCode[3]); // J <-> F

    // 2. Keep values (D/P, N/W, M/X, T/E)
    // Indexes 2, 4, 5, 6 remain same

    return partnerCode.join('');
};

export const getWorstMatch = (myCode: string): string => {
    // Worst match: Flip core values (D/P, N/W, M/X)
    const partnerCode = myCode.split('');
    partnerCode[2] = flip(myCode[2]);
    partnerCode[4] = flip(myCode[4]);
    partnerCode[6] = flip(myCode[6]);
    return partnerCode.join('');
};
