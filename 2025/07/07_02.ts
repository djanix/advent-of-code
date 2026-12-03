import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8');
const lines = data.split('\n');

const startingLine = lines.shift();
const startingPosition = startingLine.indexOf('S');
const tachyons = new Set<number>();
tachyons.add(startingPosition);

let total = 0;

function split(position: number, lines: string[]) {
  if (lines.length === 1) return total++;
  if (lines[0][position] === '^') {
    split(position - 1, lines.slice(1, lines.length));
    return split(position + 1, lines.slice(1, lines.length));
  } else {
    return split(position, lines.slice(1, lines.length));
  }
}

split(startingPosition, lines);

console.log(total);
