import express from "express";
import {userLogin,registerUser, adminLogin} from '../controllers/usersController.js'

const userRoute = express.Router()

userRoute.post("/register",registerUser);
userRoute.post("/login",userLogin);
userRoute.post("/admin",adminLogin);

export default userRoute