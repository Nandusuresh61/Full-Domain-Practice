import express from 'express'
import rateLimit from 'express-rate-limit'
const app = express();

const users = [{id:1,name:"nandu"},{id:2,name:"aswin"}];

const limiter = rateLimit({
    windowMs:.5*60*1000,
    max: 5,
    message:"tooo many request please try again"
})
app.use('/',limiter)

app.get('/main:id',(req,res) => {
    const id = parseInt(req.params.id);
    const user = users.filter(elem => elem.id === id);
    res.send(user)    
})

app.route('/user')
    .get((req,res) => {
        res.json({users})
    })

const port = 8080;

app.listen(port,()=>console.log(`server is running at http://localhost:${port}`));erver Errors
