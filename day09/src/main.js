import {part1, part2} from "./day09.js"
import fs from 'fs';

fs.readFile('resources/input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log(part1(data))
    console.log(part2(data))
});
