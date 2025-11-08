import fs from 'fs';

fs.writeFile('./dump/filetowo.txt','no content',(err) =>{
    if(err) throw err
    console.log('file created ')
});
console.log('iam first')
