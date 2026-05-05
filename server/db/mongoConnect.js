const mongoose = require('mongoose');
const { config } = require('../config/secret');
main().catch(err => console.log(err));

async function main() {
  await mongoose.connect(config.MONGO_URI);
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
  // await mongoose.connect('mongodb://moti2:Mg206491300@127.0.0.1:27017/test');
  console.log("mongo connect ortProject atlas");
}