import { readdirSync, readFileSync, writeFileSync } from "fs";
const name = readdirSync("/input")[0];
const input = readFileSync("/input/" + name);
const output = Buffer.alloc(input.length + 1);
let start = 0, written = 0;
for (let index = 0; index <= input.length; index++) {
  if (index < input.length && input[index] !== 10) continue;
  if (index === input.length && start === index) break;
  let end = index;
  while (end > start) {
    let begin = end - 1;
    while (begin > start && (input[begin] & 192) === 128) begin--;
    for (let i = begin; i < end; i++) output[written++] = input[i];
    end = begin;
  }
  output[written++] = 10;
  start = index + 1;
}
writeFileSync("/output/" + name.replace(".in", ".out"), output.subarray(0, written));
