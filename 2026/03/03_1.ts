import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8');
const lines = data.split('\n');

type coordinate = { x: number; y: number };

let squareCount = 0;

const isSquare = (topLeft: coordinate, topRight: coordinate) => {
  const distance = topRight.x - topLeft.x;

  const bottomLeft: coordinate = { x: topLeft.x, y: topLeft.y + distance };
  const bottomRight: coordinate = { x: topRight.x, y: topRight.y + distance };

  if (lines[bottomLeft.y]?.[bottomLeft.x] !== '#') return false;
  if (lines[bottomRight.y]?.[bottomRight.x] !== '#') return false;

  return true;
};

lines.forEach((line, index) => {
  for (let x = 0; x < line.length; x++) {
    if (line[x] !== '#') continue;

    let nextPosition = x + 1;

    while (nextPosition < line.length) {
      if (line[nextPosition] === '#') {
        const topLeft = { x, y: index };
        const topRight = { x: nextPosition, y: index };

        if (isSquare(topLeft, topRight)) squareCount++;
      }
      nextPosition++;
    }
  }
});

console.log(squareCount);
