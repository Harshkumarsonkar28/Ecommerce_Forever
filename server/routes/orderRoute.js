import express from 'express'
import { placeOrder,userOrders,allOrders,updateStatus,verifyStripe,placeOrderStripe} from '../controllers/orderController.js'

import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

const orderRoute = express.Router();
// adminstatus
orderRoute.post("/list",adminAuth,allOrders);
orderRoute.post("/status",adminAuth,updateStatus);

orderRoute.post("/place",authUser,placeOrder);
orderRoute.post("/stripe",authUser,placeOrderStripe)
orderRoute.post("/userorders",authUser,userOrders);

orderRoute.post("/verifyStripe",authUser,verifyStripe)

export default orderRoute;