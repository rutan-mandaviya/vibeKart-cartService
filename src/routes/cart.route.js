const express=require('express')
const router=express.Router()
const authMiddleware=require('../Middleware/auth.middleware')
const cartController=require('../controllers/cart.controller')
const validationMiddleware=require('../Middleware/validator.middleware')


router.post('/items',validationMiddleware.validateAddItemToCart,
    authMiddleware.CreateauthMiddleware(['user']),cartController.addItemstoCart)

router.patch(
    '/items/:productId',
    validationMiddleware.validateUpdateCartItem,
    authMiddleware.CreateauthMiddleware([ 'user' ]),
    cartController.updateItemQuantity
);

router.get('/',authMiddleware.CreateauthMiddleware([ 'user' ]),
    cartController.Getcart)


module.exports=router