import userModel from "../models/userModel.js"


// add products to user cart
const addToCart = async (req,res)=>{
    try{
        const {userId,itemId,size} = req.body

        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData;

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1
            }
            else{
                cartData[itemId][size] = 1
            }
        }else{
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }
        await userModel.findByIdAndUpdate(userId,{cartData})

        res.json({success: true,message:"Products Added to the Cart"})

    }catch(error){

        console.log(error)
        res.json({success: false, message: error.message})

    }
}


// update user cart
const updateCart = async (req, res) => {
    try {
        const { userId, itemId, size, quantity } = req.body;

        const userData = await userModel.findById(userId);
        const cartData = userData.cartData || {};

        // make sure the item exists before setting the size
        if (!cartData[itemId]) {
            cartData[itemId] = {};
        }

        if (quantity <= 0) {
            // remove the size, and the item if no sizes are left
            delete cartData[itemId][size];
            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId];
            }
        } else {
            cartData[itemId][size] = quantity;
        }

        await userModel.findByIdAndUpdate(userId, { cartData });

        res.json({ success: true, message: "Cart Updated" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};


// get user cart
const getUserCart = async(req,res) =>{
    try {
        const {userId} = req.body
        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData;

        res.json({success: true, cartData})
        
    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }

}

export {addToCart,updateCart,getUserCart}