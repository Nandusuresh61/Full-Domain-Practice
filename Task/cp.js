// import {exec} from 'child_process'


// exec("node index.js",(error,stdout,stderr) =>{
//     if(error){
//         console.error("error", error.message)
//         return ;
//     }
//     if(stderr){
//         console.log("stderr:",stderr)
//     }
//     console.log("Node version:", stdout)
// })

// import { spawn } from 'child_process';


// const child = spawn("cmd.exe",["/c","dir"]);

// child.stdout.on("data",(data) =>{
//     console.log(data.toString());
// })

// child.stderr.on("data",(stderr) =>{
//     console.error("Error:",stderr)
// })

// child.on('close',(code) =>{
//     console.log('child process exited with code ',code)
// })


// import { fork } from "child_process";

// const child = fork("./worker.js");

// child.on("message",(msg) => {
//     console.log("message from child",msg);
// })
// child.send('hello from parent')


// import { exec } from "child_process";


// exec("dir", (error, stderr, stdout) => {

//     if (error) {
//         console.error("Error:", error.message);
//         return;
//     }
//     if (stderr) {
//         console.error("stderr:", stderr)
//         return;
//     }
//     console.log("this directry accessed", stdout)
// })



import { spawn } from "child_process";

const child = spawn("cmd.exe",["/c","dir"]);

child.stdout.on("data",(data) => {
    console.log(String(data))
})

child.stderr.on('error',(stderr)=>{
    console.log(stderr)
})
child.on('close',(code) =>{
    console.log("exit with",code)
})