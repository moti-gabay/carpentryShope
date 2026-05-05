 const { UserModel } = require("../models/userModel");

exports.favoriteReq = {
    addToFavorite: async (req,res) => {
        const {idFavorite} = req.params;
        try{
            const user = await UserModel.findOne({_id:req.tokenData._id});            
            user.favoriteGuides.push(idFavorite);
            await user.save();
            return res.status(201).json(user.favoriteGuides);
        }
        catch (error) {
            console.log(error);
            res.status(502).json({msg_err:error})
        }
    },
    deleteFromFavorite: async (req,res) => {
        const {idFavorite} = req.params;
        try{
            const user = await UserModel.findOne({_id:req.tokenData._id});
            const newFavorite = user.favoriteGuides.filter(item => item !== idFavorite); 
            user.favoriteGuides = newFavorite;
            await user.save();
            return res.status(201).json(newFavorite);
        }
        catch (error) {
            console.log(error);
            res.status(502).json({msg_err:error})
        }
    }
}