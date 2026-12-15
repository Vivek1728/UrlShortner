const express = require("express");
const urlRoutes = require("./routes/url");
const {connectToMongoDB} = require("./connection");

const app = express();
const PORT=8001;

connectToMongoDB("mongodb://127.0.0.1:27017/myshorturl")
    .then(()=>console.log("MongoDb connected"));

app.use(express.json());

app.use("/url", urlRoutes);

app.listen(PORT,()=>console.log(`Server started at Port : ${PORT}`));