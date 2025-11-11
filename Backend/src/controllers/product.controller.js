import {asynchandler} from '../utils/asynchandler.js';
import {ApiError} from '../utils/apierror.js'
import {uploadoncloud} from '../utils/cloudinary.js'
import {ApiResponse} from '../utils/apiresponse.js'
import {Product} from '../models/Product.models.js'

const registerProduct=asynchandler(async(req,res)=>{
    const {name,desc,category}=req.body
    console.log(name)

    //validation:
    if(!name) throw new ApiError(400,"name is required");
    if(!desc) throw new ApiError(400,"description is required");
    
    //upload image
    const imglocalpath=req.files?.image?.[0]?.path
    let image=""
    if(!imglocalpath) throw new ApiError(500,"Image is required");
    if(imglocalpath)
    {
        const uploaded=await uploadoncloud(imglocalpath)
        image=uploaded.url
    }

    //create product
    const createp=await Product.create({
        name,
        desc,
        image,
        category
    })

    const created=await Product.findById(createp._id);
    if(!created)
    {
        throw new ApiError(409,"couldnt create product");
    }
    return res.status(201).json(new ApiResponse(201,created,"created product!"));

})

const getProduct = asynchandler(async (req, res) => {
  const { name, category } = req.query; // <-- grab category from query params

  let filter = {};

  // ✅ filter by category if provided
  if (category) {
    filter.category = { $regex: new RegExp(`^${category}$`, "i") }; // case-insensitive match
  }

  // ✅ filter by product name if provided
  if (name) {
    filter.name = { $regex: new RegExp(name, "i") };
  }

  const products = await Product.find(filter);

  return res
    .status(200)
    .json(new ApiResponse(200, products, "Products fetched successfully!"));
});


export {getProduct,registerProduct};