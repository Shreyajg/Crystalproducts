// cloudinary.js
import dotenv from 'dotenv';
dotenv.config(); // ensures env vars are loaded even if imported early

import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadoncloud = async (localfilepath) => {
  try {
    if (!localfilepath) return null;

    const resp = await cloudinary.uploader.upload(localfilepath, {
      resource_type: "auto",
    });

    console.log("File uploaded:", resp.secure_url);
    return resp;
  } catch (error) {
    if (fs.existsSync(localfilepath)) fs.unlinkSync(localfilepath);
    console.error("Cloudinary upload error:", error);
    return null;
  }
};

export { uploadoncloud };
