const express= require ("express");
const server=express();
server.get("/hi",()=>{
    res.send("Hello");
})
server.listen(4000,()=>{
    console.log("SERVER IS LISTENING")
})