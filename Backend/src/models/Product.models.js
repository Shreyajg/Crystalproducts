import mongoose,{Schema} from 'mongoose';

const ProductSchema= new Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        index:true
    },
    desc:{
        type:String,
        required:true,
        trim:true,
    },
    image:{
        type:String,
        required:true,
    },
    category: {
        type: String,
        required: true, // optional
        enum: [
          "Solder Materials",
          "Solder Paste",
          "Flux & Flux Paste",
          "Adhesives",
          "Solder Wick / Desoldering Tools",
          "Iron Tip Tinner / Cleaner",
          "Water-Based Cleaners",
          "Solder Preforms & 3D Package Balls"
        ] // optional but ensures only valid categories
    }
},{timestamps:true});

export const Product=mongoose.model("Product",ProductSchema);