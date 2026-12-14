import { readFileSync } from 'node:fs';

const data = readFileSync('input', 'utf8').split(' ');

const commands = data.map((x) => x.slice(1, -1));
const maxDisplay = 4;

let values: string[][] = [];

values.push([...commandPermutations('0', commands, new Set())]);

function commandPermutations(value: string, commands: string[], allValues: Set<string>): Set<string> {
  let values: Set<string> = new Set();

  commands.forEach((command) => {
    if (isReplaceCommand(command)) {
      const [oldVal, newVal] = command.split('->');
      const newValue = value.replace(new RegExp(oldVal, 'g'), newVal);
      if (!allValues.has(newValue)) values.add(newValue);
    } else if (isMultiplyCommand(command)) {
      const newValue = (parseInt(value, 10) * parseInt(command.slice(1), 10)).toString();
      if (newValue.length <= maxDisplay && !allValues.has(newValue)) values.add(newValue);
    } else if (isDivideCommand(command)) {
      const newValue = Math.floor(parseInt(value, 10) / parseInt(command.slice(1), 10)).toString();
      if (!allValues.has(newValue)) values.add(newValue);
    } else if (isOctalCommand(command)) {
      const newValue = parseInt(value, 10).toString(8);
      if (newValue.length <= maxDisplay && !allValues.has(newValue)) values.add(newValue);
    } else if (isBackspaceCommand(command)) {
      const newValue = value.slice(0, -1);
      if (value !== '0' && value.length !== 1 && !allValues.has(newValue)) values.add(newValue);
    } else if (isAppendCommand(command)) {
      const newValue = value === '0' ? command : value + command;
      if (newValue.length <= maxDisplay && !allValues.has(newValue)) values.add(newValue);
    } else {
      throw new Error(`Unknown instruction: ${command}`);
    }
  });

  values.delete('');
  values.delete('0');
  values.delete('NaN');

  if (!values.size) {
    return allValues;
  }

  const allNewValues = new Set([...allValues, ...values]);
  return [...values].reduce((newValues: Set<string>, value): Set<string> => {
    return commandPermutations(value, commands, new Set([...newValues, ...allNewValues]));
  }, new Set<string>());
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

// const sortedValues = uniqueValues.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
// console.table(sortedValues);
const result = uniqueValues.reduce((acc, value) => acc + parseInt(value, 10), 0);

console.log(result); // 21505
