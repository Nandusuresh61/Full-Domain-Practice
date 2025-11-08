import fs from 'fs'

fs.stat('main.txt',(err,stats)=>{
    if(err) throw err
    console.log(stats)
})