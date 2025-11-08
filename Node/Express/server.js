import express from 'express'



const app = express();
const books = [
  { title: "1984", author: "George Orwell", year: 1949, category: "fiction" },
  { title: "Animal Farm", author: "George Orwell", year: 1945, category: "fiction" },
  { title: "Sapiens", author: "Yuval Noah Harari", year: 2011, category: "history" },
  { title: "A Brief History of Time", author: "Stephen Hawking", year: 1988, category: "science" },
  { title: "The Selfish Gene", author: "Richard Dawkins", year: 1976, category: "science" }
];

app.get('/',(req,res) =>{
    res.send('server is running....');
})

app.get('/main/:id',(req,res) => {
    const id = req.params.id;
    res.json({id});
})

app.get('/query',(req,res) => {
    const {n,m} = req.query;
    let sum = parseInt(n) + parseInt(m);
    res.json({sum})
})


app.get('/combined/:id',(req,res) =>{
    const id = req.params.id;
    const {name,age} = req.query;

    res.json({id,name,age});
})

app.get('/book/:category',(req,res) =>{
    const category = req.params.category;
    const {author,sort,limit} = req.query;
    const result = books.filter((book) => book.author == author);
    res.json({result}); 
})


const port = 3000;

app.listen(port,() => console.log(`server is running at http://localhost:${port}`))