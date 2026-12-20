import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "../config/mangodb.js";
import connectCloudinary from "../config/cloudnary.js"; 
import userRouter from "./userRoute.js";
import productRouter from "./productRoute.js";
import cartRouter from "./cartRoute.js";
import orderRouter from "./orderRoute.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

connectDB();
connectCloudinary();

app.use(express.json());
app.use(cors());

//api endpoints
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order', orderRouter)

app.get("/", (req, res) => {
    res.send("API is working");
});
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log("Server started on port: " + port);
  });
}

export default app;