import fs from 'fs'

const readStream = fs.createReadStream('main.txt');

const writeStream = fs.createWriteStream('second.txt');



readStream.pipe(writeStream);

writeStream.on('finish',()=>{
    console.log('writing finished...')
})

fs.mkdir('main',(err) =>{
    if(err) throw err
    console.log('folder created.')
})