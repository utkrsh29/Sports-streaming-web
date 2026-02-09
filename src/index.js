import express from "express";
import bodyParser from "body-parser";
const app=express();
app.use(express.json());
app.use(bodyParser.urlencoded({extended:true}));

app.listen(8000,()=>{
    console.log("The server is running on port 8000");
})