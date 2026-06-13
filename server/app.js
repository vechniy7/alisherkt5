import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoute from "./routes/authRoute.js";
const PORT = 5000;

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth" ,authRoute);

const start = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/exclusive");
    app.listen(PORT, () => {
      console.log(`Сервер успешно запущен ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
