import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloud.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    return {
      folder: "teacher_contents",
      resource_type: "auto",
      access_mode: "public", 
      allowed_formats: [
        "jpg", "jpeg", "png",
        "pdf", "doc", "docx",
        "ppt", "pptx", "txt",
      ],
      public_id: file.originalname.split(".")[0], 
    };
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, 
});