const express = require('express')
require('dotenv').config()
const routers = require('./routers/routers')
const app = express()
app.use(express.json())
app.use('/product',routers)
app.get('/',(req,res) => {
    return res.status(200).json({
        message:'Hello mySql'
    })
})

const PORT = process.env.PORT || 4000

app.listen(PORT,() => {
    console.log(`server listen on http://localhost:${PORT}`);
    
})