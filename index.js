import express from "express";
import cors from "cors";
import "dotenv/config";
import userRoutes  from "./routes/userRoutes.js";

const app = express();

//middlewares
app.use(cors());
app.use(express.json());

//checking server

app.get("/", (req, res) => {
  return res.send("backend is working");
});

//api
app.use("/api/users", userRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server is running on port http://localhost:${PORT}`);
});