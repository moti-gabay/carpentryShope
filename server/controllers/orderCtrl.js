const { validOrder } = require("../validations/valid");
const { OrderModel } = require('../models/orderModel');

exports.orderReq = {
    // order list
    orderList: async (req,res) => {
        try {
          const {year} = req.params;
          const startDate = new Date(`${year}-01-01T00:00:00Z`);
          const endDate = new Date(`${year}-12-31T23:59:59Z`);
          const data = await OrderModel
          .find({
            createdAt: {
              $gte: startDate,
              $lte: endDate,
          }})
          .sort({"createdAt":1})
          res.json(data);
        }  
        catch (error) {
            console.log(error);
            res.status(502).json({msg_err:error})
        }    
    },
    // add order
    newOrder: async (req,res) => {
        const validBody = validOrder(req.body);
        if(validBody.error){
            return res.status(400).json(validBody.error.details);
        }
        try {
            const order = await OrderModel.create(req.body);
            res.status(201).json(order);
        } 
        catch (error) {
            console.log(error);
            res.status(502).json({msg_err:error})
        }
    },
    // delete order
    deleteOrder: async (req,res) => {
        try{
            const {id} = req.params;
            const data = await OrderModel.deleteOne({_id:id})
            res.status(201).json(data);
         }
        catch(error){
            console.log(error);
            res.status(502).json({msg_err:error})
        }
    },
    // change order status
    changeStatus: async (req,res) => {
        try {
           const {id, status} = req.params;
           const data = await OrderModel.updateOne({_id:id}, {status}) 
           res.status(201).json(data);
        } 
        catch(error) {
            console.log(error);
            res.status(502).json({msg_err:error})
        }
    }
}