const express = require ('express')


const app = express()
app.use(express.json())

const notes = []

app.post('/notes',(req,res)=>{
     notes.push(req.body)

     res.status(201).json({
        message:"note created succesfully",
        notes:notes
     })
})

app.delete('/notes/:index',(req,res)=>{
      
    const index = req.params.index
     delete notes[index]
     res.status(200).json({
        message:"note deleted succesfully"
     })
})

app.patch('/notes/:index/',(req,res)=>{
    const index  = req.params.index
    const description = req.params.description

    notes[index].description = description

    res.status(200).json({
        message:"message updated succesfully"
    })
})

module.exports= app