import fs, { read } from 'fs'

const readStream = fs.createReadStream('main.txt','utf8');

readStream.on('data',(chunk) =>{
    console.log(chunk)
})
readStream.on('end',() => {
    console.log('reading finished...')
})
readStream.on('error',(err)=>{
    console.log('Error:',err);
})

const writeStream  = fs.createWriteStream('second.txt');
writeStream.write('this is the content i want to add to this file \n');
writeStream.write('this is the second line i want to done \n');
writeStream.end('last line \n')

writeStream.on('finish',()=>{
    console.log('finished writing')
})

writeStream.on('error',(err) =>{
    console.log(err);
})

