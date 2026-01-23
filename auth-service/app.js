import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import { setupSwagger } from "./config/swagger.js";



dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

setupSwagger(app);


app.get("/", (req, res) => {
  res.json({ service: "Auth Service", status: "running" });
});

app.use("/auth", authRoutes);

app.listen(3001, () => {
  console.log("Auth Service running on port 3001");
});
