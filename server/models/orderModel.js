const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userId: String,
    shipping: Boolean,
    freeShipping:Boolean,
    orderNumber:{
        type: String, default: Date.now()
    },
    name:String,
    email:String,
    phone:String,
    cart:{
        type: Array,
    },
    status:{
        type:String, default:'pending' // arrive, onWay, late..
    },
    price:Number,
    city: String,
    zipCode: String,
    streetNumber: String,
    houseNumber: String,
    moreDetails:String,
},{timestamps:true})

exports.OrderModel = mongoose.model("orders", orderSchema);