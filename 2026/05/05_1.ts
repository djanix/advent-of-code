import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8').split(' ');

const commands = data.map((x) => x.slice(1, -1));
const maxCommands = 3;

let values: string[][] = [];

for (let x = 0; x < maxCommands; x++) {
  if (x === 0) {
    values.push(commandPermutations('0', commands));
  } else {
    values[x - 1].forEach((value) => {
      values[x] = [...(values[x] || []), ...commandPermutations(value, commands)];
    });
  }
}

function commandPermutations(value: string, commands: string[]): string[] {
  let values: string[] = [];

  commands.forEach((command) => {
    if (isReplaceCommand(command)) {
      const [oldValue, newValue] = command.split('->');
      values.push(value.replace(new RegExp(oldValue, 'g'), newValue));
    } else if (isMultiplyCommand(command)) {
      values.push((parseInt(value, 10) * parseInt(command.slice(1), 10)).toString());
    } else if (isDivideCommand(command)) {
      values.push(Math.floor(parseInt(value, 10) / parseInt(command.slice(1), 10)).toString());
    } else if (isOctalCommand(command)) {
      values.push(parseInt(value, 10).toString(8));
    } else if (isBackspaceCommand(command)) {
      value === '0' || value.length === 1 ? values.push('0') : values.push(value.slice(0, -1));
    } else if (isAppendCommand(command)) {
      value === '0' ? values.push(command) : values.push(value + command);
    } else {
      throw new Error(`Unknown instruction: ${command}`);
    }
  });

  return values.filter((value) => value !== '' && value !== '0' && value !== 'NaN');
}

function isAppendCommand(command: string) {
  const parsedValue = parseInt(command, 10);
  if (isNaN(parsedValue) || !Number.isFinite(parsedValue)) return false;
  return true;
}

function isMultiplyCommand(command: string) {
  return command.startsWith('*');
}

function isDivideCommand(command: string) {
  return command.startsWith('/');
}

function isReplaceCommand(command: string) {
  return command.search(/^\d+->\d+$/) === 0;
}

function isOctalCommand(command: string) {
  return command === 'oct';
}

function isBackspaceCommand(command: string) {
  return command === 'bksp';
}

const allValues = values.flat();
const uniqueValues = [...new Set(allValues)];
//const sortedValues = uniqueValues.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
const result = uniqueValues.reduce((acc, value) => acc + parseInt(value, 10), 0);
console.log(result); // 21505
