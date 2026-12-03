import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8');
const lines = data.split('\n');
const maxConnectionCount = 1000;

interface Box {
  id: number;
  x: number;
  y: number;
  z: number;
}

interface Connection {
  box1: Box;
  box2: Box;
  distance: number;
}

const boxes = lines.map((line) => line.split(',').map(Number));
const connections: Connection[] = buildAllPossibleConnections(boxes);

let circuits: Box[][] = buildCircuitList(connections, maxConnectionCount);

const answer = circuits[0].length * circuits[1].length * circuits[2].length;

console.log(answer);

function buildAllPossibleConnections(boxes: number[][]): Connection[] {
  let connectionList: Connection[] = [];

  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const box1 = { id: i, x: boxes[i][0], y: boxes[i][1], z: boxes[i][2] };
      const box2 = { id: j, x: boxes[j][0], y: boxes[j][1], z: boxes[j][2] };

      const distance = Math.sqrt(
        Math.pow(box1.x - box2.x, 2) + Math.pow(box1.y - box2.y, 2) + Math.pow(box1.z - box2.z, 2),
      );

      connectionList.push({ box1, box2, distance });
    }
  }

  return connectionList.sort((a, b) => a.distance - b.distance);
}

function buildCircuitList(connections: Connection[], maxConnectionCount = 1) {
  let circuitList: Box[][] = [];

  for (let i = 0; i <= maxConnectionCount; i++) {
    const index = circuitList.findIndex((circuit) => {
      return circuit.some((box) => box.id === connections[i].box1.id || box.id === connections[i].box2.id);
    });

    if (index === -1) {
      circuitList.push([connections[i].box1, connections[i].box2]);
    } else {
      if (!circuitList[index].some((box) => box.id === connections[i].box1.id)) {
        circuitList[index].push(connections[i].box1);
      }

      if (!circuitList[index].some((box) => box.id === connections[i].box2.id)) {
        circuitList[index].push(connections[i].box2);
      }
    }
  }

  return circuitList.sort((a, b) => b.length - a.length);
}
