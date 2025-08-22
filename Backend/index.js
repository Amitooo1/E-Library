import express from "express";
import dotenv from "dotenv";
import cors from 'cors';
import mongoose from "mongoose";
import bookRoute from './route/bookRoute.js';
import userRoute from './route/user.route.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const port = process.env.PORT || 4000;
const URI=process.env.MongoDBURI;


//connect to mongoDB
try{
    mongoose.connect(URI);
    console.log("connected to mongoDB");
}catch(error){
    console.log("Error:",error);
}
app.use("/book", bookRoute);
app.use("/user", userRoute);

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`)
})
