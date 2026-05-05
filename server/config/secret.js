require("dotenv").config();

exports.config = {
  PORT:process.env.PORT,
  TOKEN_SECRET:process.env.TOKEN_SECRET,
  MONGO_URI:process.env.MONGO_URI,
  // CLOUD_NAME:"dccoiwwxy",
  // CLOUD_KEY:"664974667326928",
  // CLOUD_SECRET:"dZhz2yfM5I8k9OB60HO9zVprjpI"  
  //
  // SERVICE_ID:process.env.SERVICE_ID,
  // TEMPLATE_ID:process.env.TEMPLATE_ID,
  // PUBLIC_KEY:process.env.PUBLIC_KEY,
  
  EMAIL_USER:process.env.EMAIL_USER,
  EMAIL_PASSWORD:process.env.EMAIL_PASSWORD}