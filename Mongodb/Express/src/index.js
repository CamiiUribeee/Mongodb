 //import Server from "./config/server.js";
 import {MongoClient, ObjectId} from "mongodb";
 import express from 'express';

 const app = express();

 // driver :// usuario:contraseña @ip:port/nombre_basedatos
 const client = new MongoClient("mongodb://localhost:27017");


 const connection = async()=>{
    try{
        await client.connect();
        return client.db("test")
    }catch (e){
        console.log("==========ERROR==========");
        console.log(e);
    }
 }

 app.get("/post", async(req,res)=>{
    const db = await connection();
    const tournaments = db.collection("tournaments")

    const result = tournaments.insertOne({
        "nombre": 'Camila',
        "apellido": 'Uribe'
    })
    res.json(result)

 })


 app.get("/getMongo/:id", async(req,res)=>{
    const {id} = req.params; 
    const db = await connection();
    const tournaments = db.collection("tournaments")
    const objectId = new ObjectId(id)
    const result = await tournaments.findOne({_id : objectId})
    console.log(id, objectId);
    res.json(result)
 })




/*
 const server = new Server();

 server.runServer();
*/


 app.listen(3000,()=>{
    console.log("server");
 })