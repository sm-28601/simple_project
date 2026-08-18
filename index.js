import express from "express"
import dotenv from "dotenv"
dotenv.config()

const port=process.env.PORT || 5000

const app=express()

app.get("/health",(req,res)=>{
   return res.status(200).json({message:"Hello i learned how to build ci cd  pipeline👍"})
})
app.get("/",(req,res)=>{
   return res.status(200).json({message:"hello sahil maurya👍"})
})

app.listen(port,()=>{
    console.log(`server started ${port}`)
})