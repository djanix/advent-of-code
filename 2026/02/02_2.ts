import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8').split('');

const colorPattern = 'roygbv'.split('');

let currentPositionIndex = 0;

const order = [...colorPattern.slice(0, 1).reverse(), ...colorPattern.slice(1).reverse()];

data.sort((a, b) => {
  return order.indexOf(a) - order.indexOf(b);
});

const distance = data.reduce((total, nextPosition) => {
  const nextPositionIndex = colorPattern.findIndex((color) => color === nextPosition);

  const delta = nextPositionIndex - currentPositionIndex;

  let travelDistance = 0;

  if (delta === 0) {
    travelDistance = colorPattern.length;
  } else if (delta > 0) {
    travelDistance = delta;
  } else {
    travelDistance = colorPattern.length + delta;
  }

  console.log('currentPosition', colorPattern[currentPositionIndex], currentPositionIndex);
  console.log('nextPosition', nextPosition, nextPositionIndex);
  console.log('travelDistance', travelDistance, total + travelDistance);
  console.log('-----------------------------');

  currentPositionIndex = nextPositionIndex;
  return total + travelDistance;
}, 0);

console.log(distance);
