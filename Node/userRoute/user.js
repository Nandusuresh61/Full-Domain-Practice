import express from 'express'

const user = express.Router()

user.get('/',(req,res)=>{
    console.log('from user')
})


export default user ;