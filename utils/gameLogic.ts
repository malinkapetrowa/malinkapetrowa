
import { Question } from '../types';

const getRandomInt = (min: number, max: number): number => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const sumDigits = (n: number): number => {
  return n.toString().split('').reduce((sum, digit) => sum + parseInt(digit, 10), 0);
};

const getDivisors = (n: number, divisors: number[]): number[] => {
    return divisors.filter(d => {
        if (d === 3) return sumDigits(n) % 3 === 0;
        if (d === 9) return sumDigits(n) % 9 === 0;
        if (d === 4) return n % 100 % 4 === 0;
        return n % d === 0;
    });
};

const generateNumber = (level: number, shouldBeDivisible: boolean): number => {
    let num: number;
    const range = level < 10 ? [10, 500] : [100, 2000];
    
    switch(level) {
        case 1: // Divisible by 2
            return shouldBeDivisible ? getRandomInt(range[0]/2, range[1]/2) * 2 : getRandomInt(range[0]/2, range[1]/2) * 2 + 1;
        case 2: // Divisible by 10
            return shouldBeDivisible ? getRandomInt(range[0]/10, range[1]/10) * 10 : getRandomInt(range[0], range[1]) * 10 + getRandomInt(1, 9);
        case 3: // Divisible by 5
            return shouldBeDivisible ? getRandomInt(range[0]/5, range[1]/5) * 5 : getRandomInt(range[0], range[1]) * 10 + [1,2,3,4,6,7,8,9][getRandomInt(0,7)];
        case 4: // Divisible by 3
            do { num = getRandomInt(range[0], range[1]); } while ((sumDigits(num) % 3 === 0) !== shouldBeDivisible);
            return num;
        case 8: // Divisible by 9
            do { num = getRandomInt(range[0], range[1]); } while ((sumDigits(num) % 9 === 0) !== shouldBeDivisible);
            return num;
        case 9: // Divisible by 4
            do { num = getRandomInt(range[0], range[1]); } while ((num % 4 === 0) !== shouldBeDivisible);
            return num;
        case 5: // Multiple divisors
            do { num = getRandomInt(10, 1000); } while (getDivisors(num, [2,3,5,10]).length === 0);
            return num;
        case 6: // Exactly one divisor
            do { num = getRandomInt(10, 1000); } while (getDivisors(num, [2,3,5,10]).length !== 1);
            return num;
        case 7: // Exactly two divisors
            do { num = getRandomInt(10, 1000); } while (getDivisors(num, [2,3,5,10]).length !== 2);
            return num;
        case 10: // Challenge
            return getRandomInt(100, 5000);
        default:
            return getRandomInt(10, 100);
    }
}

const getExplanation = (divisor: number): string => {
    switch(divisor) {
        case 2: return "Число се дели на 2, ако последната му цифра е 0, 2, 4, 6 или 8.";
        case 3: return "Число се дели на 3, ако сборът от цифрите му се дели на 3.";
        case 4: return "Число се дели на 4, ако числото, образувано от последните му две цифри, се дели на 4.";
        case 5: return "Число се дели на 5, ако последната му цифра е 0 или 5.";
        case 9: return "Число се дели на 9, ако сборът от цифрите му се дели на 9.";
        case 10: return "Число се дели на 10, ако последната му цифра е 0.";
        default: return "";
    }
}

export const generateQuestionForLevel = (level: number, questionIndex: number): Question => {
    const shouldBeDivisible = questionIndex % 2 === 0;

    if (level <= 4 || level === 8 || level === 9) {
        const divisorMap: {[key: number]: number} = { 1: 2, 2: 10, 3: 5, 4: 3, 8: 9, 9: 4 };
        const divisor = divisorMap[level];
        const number = generateNumber(level, shouldBeDivisible);
        return {
            number,
            type: 'yes-no',
            correctAnswer: number % divisor === 0 || (divisor === 3 && sumDigits(number) % 3 === 0) || (divisor === 9 && sumDigits(number) % 9 === 0),
            explanation: getExplanation(divisor),
        };
    } else { // Levels 5, 6, 7, 10
        const divisors = [2, 3, 5, 10];
        // For level 10, add 4 and 9 for more difficulty
        const challengeDivisors = questionIndex > 10 ? [2,3,4,5,9,10] : [2,3,5,10];
        const currentDivisors = level === 10 ? challengeDivisors : divisors;
        
        const number = generateNumber(level, true); // shouldBeDivisible doesn't matter here
        const correctDivisors = getDivisors(number, currentDivisors);

        let explanation = "";
        if (level === 5) explanation = "Проверете делимостта на числото за всяко от числата 2, 3, 5 и 10.";
        if (level === 6) explanation = `Числото трябва да се дели само на едно от числата 2, 3, 5, 10. Верният отговор е ${correctDivisors[0]}.`;
        if (level === 7) explanation = `Числото трябва да се дели на точно две от числата 2, 3, 5, 10. Верните отговори са ${correctDivisors.join(' и ')}.`;
        if (level === 10) explanation = `Верните делители са ${correctDivisors.join(', ') || 'нито един'}.`;

        return {
            number,
            type: 'multiple-choice',
            divisors: currentDivisors,
            correctAnswer: correctDivisors.sort(),
            explanation: explanation,
        };
    }
};
