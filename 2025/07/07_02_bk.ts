import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8');
const lines = data.split('\n');

const startingLine = lines.shift();
const startingPosition = startingLine.indexOf('S');
const tachyons = new Set<number>();
tachyons.add(startingPosition);

let total = 0;

function split(position: number, lines: string[]) {
  if (!lines.length) return total++;
  let newLines = lines.slice(1, lines.length);

  while (newLines.length && newLines[0][position] !== '^') {
    newLines.shift();
  }

  if (!lines.length) return total++;

  console.log(lines.length, position);

  split(position - 1, newLines);
  split(position + 1, newLines);
}

split(startingPosition, lines);

console.log(total / 2);
