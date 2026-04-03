const express = require("express")
const { protect, authorizeRole } = require("../middleware/authMiddleware")
const router = express.Router()
const mongoose = require("mongoose")
const Product = require("../models/Product.js")
const multer = require("multer")


const upload = multer({ storage: multer.memoryStorage() })

function uploadToGridFS(bucket, file) {
    return new Promise((resolve, reject) => {
        if (!file) return resolve(null)
        const uploadStream = bucket.openUploadStream(file.originalname, {
            contentType: file.mimetype
        })
        uploadStream.end(file.buffer)
        uploadStream.on("finish", () => resolve(uploadStream.id))
        uploadStream.on("error", reject)
    })
}


router.post("/add-product",
    protect,
    authorizeRole(["seller"]),
    upload.array("images", 5),
    async (req, res) => {
        console.log("REquenst reached product route")
        try {
            const { name, description, price, category, stock } = req.body
            const bucket = req.app.locals.bucket
            const imageIds = []
            console.log(req.body)
            console.log(req.files)


           for (let file of req.files) {
                const id = await uploadToGridFS(bucket, file)
                if (id) imageIds.push(id)
            }
            console.log(imageIds)

            const newProduct = await Product.create({
                seller: req.user._id,
                name,
                description,
                price,
                category,
                stock,
                image: imageIds
            })
            console.log("Seller adding products")
            console.log(newProduct)

            return res.status(200).json({ message: "Product added successfully", product: newProduct })
        }
        catch (err) {
            console.log(err)
            res.status(500).json({
                message: "Error while adding product"
            })
        }
    }
)

// get only products seller sells
router.get('/my-products',
    protect,
    authorizeRole(['seller']),
    async (req, res) => {

        try {

            const products = await Product.find({
                seller: req.user._id
            })
                .populate('seller', 'name email')
                .sort({ createdAt: -1 })

            res.status(200).json(products)


        }
        catch (err) {
            console.log("error in add-product route", err)
            return res.status(500).json({ message: "internal server error" })
        }
    }
)

// get images 
router.get('/image/:id', async (req, res) => {

    try {
        const bucket = req.app.locals.bucket
        const fileId = new mongoose.Types.ObjectId(req.params.id)
        let downloadStream = bucket.openDownloadStream(fileId)

        downloadStream.on('data', (chunk) => {
            res.write(chunk)
        })

        downloadStream.on('error', () => {
            return res.status(404).json({ message: 'Image not found' })
        })

        downloadStream.on('end', () => {
            res.end()
        })
    }

    catch (err) {
        console.log('Error in get-images route', err)
        return res.status(500).json({ message: "Error when fetching images from the server" })
    }
})

// router get all products
router.get('/all-products',async(req,res)=>{
    try{

        const products = await Product.find()
                            .populate('seller','name email')
                            .sort({createdAt:-1})
                            
        return res.status(200).json(products)
    }
    catch(err){
        console.log('Error in all-products router',err)
        return res.status(500).json({message:'Error while fetching products'})
    }
})

module.exports = router
