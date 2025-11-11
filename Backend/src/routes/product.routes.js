import {Router} from 'express';
import { upload } from '../middleware/multer.middleware.js';
import { registerProduct,getProduct } from '../controllers/product.controller.js';
import { Product } from '../models/Product.models.js';

const productRouter=Router();

productRouter.route('/').post(
    upload.fields(
        [
            {
                name:"image",
                maxCount:3,
            }
        ]
    )
    ,registerProduct
)

productRouter.get('/',getProduct);

export default productRouter;