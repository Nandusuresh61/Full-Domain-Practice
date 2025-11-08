import fs from "fs";

const arr = [1, 3,4, 5];

const pro = new Promise((resolve, reject) => {
  if (arr.some((num) => num % 2 === 0)) {
    setTimeout(() => {
      fs.writeFile("res.txt", `resolved at ${new Date()}`, (err) => {
        if (err) return reject(err);
        console.log("file created....");
        resolve("File write successful");
      });
    }, 3000);
  } else {
    reject("failed");
  }
});

pro.then((res) => console.log(res)).catch((err) => console.log(err));
