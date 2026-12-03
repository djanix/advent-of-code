import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8');
const dataArr = data.split('\n');

const map = new Map();

dataArr.forEach((val) => {
  const num = Number(val);
  if (!map.has(num)) {
    map.set(num, 1);
  } else {
    map.set(num, map.get(num) + 1);
  }
});

let top: { key: number; value: number }[] = [];

console.log(map);

map.forEach((value, key) => {
  console.log('Before', value, key, top);

  if (top.length < 3) {
    top.push({ key, value });
  } else {
    if (value > top[2].value) {
      top[2] = { key, value };
    }
  }

  top = top.sort((a, b) => {
    return a.value > b.value ? -1 : 1;
  });

  console.log('After', top);
});

const answer = top.reduce((total, item) => {
  return total * item.key;
}, 1);

console.log(answer);
