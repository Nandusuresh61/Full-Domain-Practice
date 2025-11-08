import fs from 'fs'

fs.writeFile('./node.txt','node file is created',(err) => {
    if(err) throw err
    console.log('file created ....');
})
fs.readFile('./node.txt','utf8',(err,data) =>{
    if(err) throw err;
    console.log(data)
})
fs.appendFile('./node.txt',' this is the new adding to the file node.txt',(err) =>{
    if(err) throw err;
    console.log('file updated success fully')
})
fs.rename('./node.txt','main.txt',(err)=>{
    if(err) throw err
    console.log('file renamed...');
})
fs.unlink('./test.txt',(err) => {
    if(err) throw err
    console.log('file deleted');
})