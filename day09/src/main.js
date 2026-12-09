import {part1} from "./day09.js"
import fs from 'fs';

fs.readFile('resources/input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log(part1(data)) //5886803840 too low
                             //7267477099 too low
});
