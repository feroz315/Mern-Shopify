const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const routes = require("./Routes/Products.js");

const app = express();
const PORT = 5000;

const uri = "mongodb+srv://mern:mern@mern.zpnbdwr.mongodb.net/";


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


mongoose
.connect(uri)
.then((res) => {
   console.log("mongodb Successfully Connect ");
  })
.catch((err) => {
    console.log("err",err)
});


app.use("/api", routes);


app.get("/",(req,res) => {
    console.log("backend server is working");
    res.json({
        message: "backend server is update! "
    })
});



app.listen(PORT, () => {
    console.log(`http:localhost:${PORT}`)
});