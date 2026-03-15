const express = require ('express')

const app = express()
app.use(express.json())

const notes =[]


  app.post('/khat',(req,res)=>{
       notes.push(req.body)
       res.status(201).json({
        message:"note create ho gya....",
        notes:notes
       })


  app.delete('/khat/:index',(req,res)=>{
    const index = req.params.index
    delete notes[index]
    res.status(200).json({
        message:"oops! note delete ho gya "
    })
  })     



  })

module.exports = app