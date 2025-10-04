import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/Dbconnect.js";
import connectCloudinary from "./config/Cloudinary.js";
import userRoute from "./routes/UserRoutes.js";
import productRoute from "./routes/productRoutes.js";
import cartRoute from "./routes/cartRoute.js";
import orderRoute from "./routes/orderRoute.js";

// App Comfig
const app = express();
const port = process.env.PORT || 4000;

// connect DB
connectDB();

// connect Cloudinary

connectCloudinary();

// Middleware
app.use(express.json());
app.use(cors());

// Api EndPoints
app.use("/api/user",userRoute)
app.use("/api/product",productRoute)
app.use("/api/cart",cartRoute)
app.use("/api/order",orderRoute)

app.get('/',(req,res)=>{
    res.send("Hiil")
})

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})