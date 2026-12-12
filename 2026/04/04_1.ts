import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8');
const lines = data.split('\n');

let instructions = 0;
let answer: null | number = null;

lines.forEach((line) => {
  const lineArray = line.split('');
  const knownLetters = new Set(lineArray.filter((x) => x !== '?'));
  if (knownLetters.size <= 1) return instructions++;

  let illegiblePositions = [];

  lineArray.forEach((color, index) => {
    if (color === '?') illegiblePositions.push(index);
  });

  const maxPattern = lineArray.length;

  const lineAnswer = addPermutations('', [...knownLetters], line, maxPattern);
  instructions += lineAnswer;
  answer = null;
});

function addPermutations(currentPattern: string, availableColors: string[], solution: string, max: number) {
  if (currentPattern.length > max) return null;

  availableColors.forEach((color) => {
    if (answer && currentPattern.length >= answer) return;
    const newPattern = currentPattern.concat(color);

    if (!newPattern.split('').every((color, index) => solution[index] === color || solution[index] === '?')) return;

    if (newPattern.length < availableColors.length) {
      let potentialAnswer1 = addPermutations(newPattern, availableColors, solution, max);

      if (potentialAnswer1 && (!answer || potentialAnswer1 < answer)) answer = potentialAnswer1;
    }

    if (comparePattern(newPattern, solution)) {
      if (!answer || newPattern.length < answer) {
        answer = newPattern.length;
      }
    }

    let potentialAnswer2 = addPermutations(newPattern, availableColors, solution, max);
    if (potentialAnswer2 && (!answer || potentialAnswer2 < answer)) answer = potentialAnswer2;
  });

  return answer;
}

function comparePattern(pattern: string, solution: string) {
  let completePattern = pattern;
  while (completePattern.length < solution.length) {
    completePattern += pattern;
  }
  completePattern = completePattern.slice(0, solution.length);
  return completePattern.split('').every((color, position) => {
    return solution[position] === '?' || solution[position] === color;
  });
}

console.log(instructions);
