import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8');
const lines = data.split('\n');

type coordinate = { x: number; y: number };

//[ 0, 2][ 1, 4][ 3, 3][ 2, 1]
//[+1,+2][+2,-1][-1,-2][-2,+1]

//[ 0, 0][ 0, 4][ 4, 4][ 4, 0]
//[ 0,+4][+4, 0][ 0,-4][-4, 0]

//[ 0, 4][ 4, 6][ 6, 2][ 2, 0]
//[+4,+2][+2,-4][-4,-2][-2, 4]

let squareCount = 0;

const isSquare = (topLeft: coordinate, topRight: coordinate) => {
  const deltaY = topRight.y - topLeft.y;
  const deltaX = topRight.x - topLeft.x;

  const bottomRight: coordinate = { x: topRight.x - deltaY, y: topRight.y + deltaX };
  const bottomLeft: coordinate = { x: bottomRight.x - deltaX, y: bottomRight.y - deltaY };

  if (lines[bottomRight.y]?.[bottomRight.x] !== '#') return false;
  if (lines[bottomLeft.y]?.[bottomLeft.x] !== '#') return false;

  if (bottomLeft.x < topLeft.x && bottomLeft.y <= topLeft.y) return true;
};

const trees: coordinate[] = [];

lines.forEach((line, index) => {
  for (let x = 0; x < line.length; x++) {
    if (line[x] === '#') trees.push({ x, y: index });
  }
});

trees.forEach((coordinates, index) => {
  for (let x = index + 1; x < trees.length; x++) {
    if (isSquare(coordinates, trees[x])) squareCount++;
  }
});

console.log(squareCount);
