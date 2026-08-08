// const os = require('os');
// // Info about the current user
// const user = os.userInfo();
// // method returns the system uptime in seconds
// console.log(`the system uptime is ${os.uptime()} seconds`);
// console.log(user)

// const { readFile, writeFile } = require("fs");

// readFile("./subfolder/first.txt", "utf8", (err, result) => {
//     if (err) return console.log(err);
//     const first = result;
//     readFile("./subfolder/second.txt", "utf8", (err, result) => {
//         if (err) return console.log(err);
//         const second = result;
//         writeFile(
//             "./subfolder/result-async.txt",
//             `Here is the result: ${first}, ${second}`,
//             (err) => {
//                 if (err) return console.log(err);

//                 console.log("Done!");
//             }
//         );
//     });
// });

