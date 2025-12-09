import http from "http"
import mongoose from "mongoose"
import app from "./app"
import config from "./api/config/config"
const {nodeApp,database}=config
const server=http.createServer(app)

mongoose.connect(database.urlString,database.dbOptions).then(()=>{
    console.log(`Db connected`)
})

server.listen(nodeApp.port,()=>{
    console.log(`Server is listening on Port ${nodeApp.port}`)
})