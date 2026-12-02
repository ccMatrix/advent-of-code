import * as fs from 'node:fs';
import * as path from 'node:path';

enum Positions {
    "r" = 6,
    "o" = 1,
    "y" = 2,
    "g" = 3,
    "b" = 4,
    "v" = 5
}

const convertInstructions = (instr: string) => instr.split('').map(c => c as keyof typeof Positions);

const input = convertInstructions(
    fs.readFileSync(path.join(__dirname, 'input.txt'))
        .toString()
        .trim()
    );

const runRobotProgram = (instructions: Array<keyof typeof Positions>) => {
    let position = 0;
    let lastPos = Positions.r;
    instructions.forEach(instruction => {
        const movementIndex = Positions[instruction] as number;
        if (movementIndex > lastPos) {
            position += (movementIndex - lastPos);
        }
        else {
            position += 6 + (movementIndex - lastPos);
        }
        lastPos = movementIndex;
    });
    return position;
};

const reorderProgram = (instructions: Array<keyof typeof Positions>) => {
    const newInstructions = instructions.toSorted((a, b) => {
        return Positions[b] - Positions[a];
    });
    return newInstructions;
};

console.log('Examples:');
console.log('Traveled: ', runRobotProgram(convertInstructions('obbvb')));
console.log('Traveled: ', runRobotProgram(convertInstructions('roygbv')));
console.log('Traveled: ', runRobotProgram(convertInstructions('vbgyor')));
console.log('Traveled: ', runRobotProgram(convertInstructions('vvvvvv')));
console.log('Reordered: ', runRobotProgram(reorderProgram(convertInstructions('vrvbvg'))));
console.log('Reordered: ', runRobotProgram(reorderProgram(convertInstructions('groovyyoyo'))));
console.log('Reordered: ', runRobotProgram(reorderProgram(convertInstructions('roygbvroygbvroygbv'))));

console.log('Puzzle:');
console.log('Traveled: ', runRobotProgram(input));
console.log('Reordered: ', runRobotProgram(reorderProgram(input)));