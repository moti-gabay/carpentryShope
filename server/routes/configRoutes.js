const indexR = require("./index");
const usersR = require("./users");
const productsR = require("./products");
const ordersR = require("./orders");

exports.routesInit = (app) => {
   app.use("/",indexR);
   app.use("/users",usersR);
   app.use("/products", productsR);
   app.use("/orders", ordersR);
}