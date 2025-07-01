import express from "express";
import { registerUser, loginUser, getUserInfo } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadmiddleware.js";


const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getUser", protect, getUserInfo);
//upload image
router.post("/upload",upload.single("image"),(req,res)=>{
    if(req.file){
        res.status(200).json({
            message: "Image uploaded successfully",
            imageUrl: req.file.path,
        });
    }else{
        res.status(400).json({message:"No image uploaded"});
    }
    const imageUrl=`${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    res.status(200).json({
        message: "Image uploaded successfully",
        imageUrl: imageUrl,
    });

});

export default router;
