const { Router } = require("express");
const {auth, authAdmin} = require("../middlewares/auth");
const { userReq } = require("../controllers/userCtrl");
const { cartReq } = require("../controllers/cartCtrl");
const { favoriteReq } = require("../controllers/favoriteCtrl");
const router = Router();

 router.get("/", async(req,res) => {
   res.json({msg:"Users endpoint"}); 
 })

// user requests
router.post("/signUp", userReq.signUp);
router.post("/login", userReq.login);
router.get("/getUserInfo", auth, userReq.getInfo);
router.get("/checkToken", auth, userReq.checkToken);

// user cart requests
router.post("/addToCart", auth, cartReq.addToCart);
router.patch('/changeItemAmount/:id/:amount', auth, cartReq.changeItemAmount);
router.delete("/deleteFromCart/:id", auth, cartReq.deleteFromCart);
router.delete("/resetCart", auth, cartReq.resetCart);

// user favorite request
router.patch("/addToFavorite/:idFavorite", auth, favoriteReq.addToFavorite);
router.delete("/deleteFromFavorite/:idFavorite", auth, favoriteReq.deleteFromFavorite);

// admin requests
router.get("/usersList",auth, authAdmin, userReq.usersList);
router.get("/checkAdminToken", auth, authAdmin, userReq.checkAdminToken);
router.delete("/delete/:id", auth, authAdmin, userReq.deleteUserById);
router.patch("/changeRole/:id/:role",auth, authAdmin, userReq.changeRole);

module.exports = router;