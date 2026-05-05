const { Router } = require("express");
const {auth, authAdmin} = require("../middlewares/auth");
const { orderReq } = require("../controllers/orderCtrl");
const router = Router();
// consr router = require('express').Router();
router.get("/", async(req,res) => {
    res.json({msg:"orders endpoint"}); 
})

// order list
router.get("/ordersList/:year", auth, authAdmin, orderReq.orderList);
// new order
router.post("/newOrder", orderReq.newOrder);
// delete order
router.delete("/delete/:id", auth, authAdmin, orderReq.deleteOrder);
// change order status
router.patch("/changeStatus/:id/:status", auth, authAdmin, orderReq.changeStatus);

module.exports = router;
