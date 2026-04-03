require('dotenv').config();
const express= require('express');
const mongoose= require('mongoose');

const app= express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Mongodb connected successfully"))
.catch((err) => console.error("Mongo connection error:", err));
app.get('/', (req, res) =>{
    res.send("Hello, MongoDB is connected!");
})
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`server is running on port:${PORT}`)
})
