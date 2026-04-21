import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";

//app config

const app = express();
const port = 4000;

//middleware

app.use(express.json());
app.use(cors());

//DB connection

connectDB();

// API endponts for foodRoute

app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));

// request data from server

app.get("/", (req, res) => {
  res.send("API Working");
});

//running server

app.listen(port, () => {
  console.log(`Sever Started on http://localhost:${port}`);
});
