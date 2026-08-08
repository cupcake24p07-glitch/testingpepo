// // path module
// const path = require("path");
// console.log(path.sep)
// // path.join() method joins all given path segments together using the platform-specific separator as a delimiter, then normalizes the resulting path.
// const filePath = path.join('subfolder', 'testfile.txt');
// console.log(filePath)
// const base = path.basement(filePath)
// console.log(base)

// const absolute = path.resolve(__dirname, 'subfolder', 'testfile.txt');

// fs module
const {readFileSync , writeFileSync} = require('fs');
const first = readFileSync('./subfolder/first.txt', 'utf8');
const second = readFileSync('./subfolder/second.txt', 'utf8');
writeFileSync('./subfolder/result-sync.txt', `Here is the result : ${first}, ${second}\n`, { flag: 'a' });
console.log(first, second);

