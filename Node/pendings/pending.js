// import fs from 'fs'

// fs.writeFile('./man.txt','this is the file content that i hace',(err) =>{
//     if(err)throw Error(err);
//     console.log('file writed')
// })

import corn from 'node-cron'

corn.schedule("*/5 * * * * *",() =>{
    console.log('running task in every minute',new Date());
});
