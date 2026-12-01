import * as fs from 'node:fs';
import * as path from 'node:path';

const input = fs.readFileSync(path.join(__dirname, 'input.txt'))
    .toString()
    .trim()
    .split('\n')
    .map(line => parseInt(line, 10));

const orderList = (data: number[]) => {
    const countMap: Record<number, number> = {};
    data.forEach(num => {
        countMap[num] = (countMap[num] || 0) + 1;
    });
    const orderedMap = Object.keys(countMap)
        .map(i => parseInt(i, 10))
        .toSorted((a, b) => countMap[a] > countMap[b] ? -1 : 1);
    return orderedMap;
}

const findMostUsed = (data: number[]) => orderList(data).splice(0, 3);
const findLeastUsed = (data: number[]) => orderList(data).splice(-3);

const mostUsed = findMostUsed(input);
console.log('Most Used:', mostUsed, ' result:',mostUsed.reduce((a, b) => a * b, 1));

const leastUsed = findLeastUsed(input);
console.log('Least Used:', leastUsed, ' result:',leastUsed.reduce((a, b) => a * b, 1));
