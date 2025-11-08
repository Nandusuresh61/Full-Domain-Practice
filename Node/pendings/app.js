import express from 'express';
// import user from '../userRoute/user.js '
const app = express();


// const router = express.Router();

// app.use('/',user)


// const login = (req,res,next) =>{
//     console.log('token created')
//     next(); 
// }

// app.use(login);
app.get('/',(req,res)=>{
    res.send('iam anu')
})
app.get('/err',(req,res,next)=>{
    next(new Error('iam eroor'))
})
app.use((err,req,res,next) => {
    console.log('something'); 
    next()
})


app.use((err,req,res,next) =>{
    res.send('sumersh')
})

















const port = 3000
app.listen(port ,() => console.log(`server is running at http://localhost:${port}`))