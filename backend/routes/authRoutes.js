const jwt = require("jsonwebtoken");
const Seller = require("../models/Seller");
const {generateAccessToken} = require("../utils/generateTokens");
const express = require("express");
const router = express.Router();
router.post("/regenerate-access-token", async (req, res) => {


    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        return res.status(401).json({message: "No refresh token"})
    }


    try {
        // Get the token from cookies
        // const refreshToken = req.cookies.refreshToken

        // Use jwt verify to compare it
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN)
        // const seller = Seller.findById(decoded.id)
        //
        // if (!seller) {
        //     return res.status(400).json({ message: "Please login again" })
        // }

        let user = await Seller.findById(decoded.id);
        if (!user) {
            user = await BuyerSchema.findById(decoded.id);
        }
        if (!user || user.refreshToken !== refreshToken) {
            return res.status(403).json({message: "Invalid refresh token"})
        }

        const newAccessToken = jwt.sign({
                id: user._id, role: user.role
            },
            process.env.JWT_TOKEN,
            {
                expiresIn: "15m"
            }
        )

        // const newAccessToken = generateAccessToken(seller)
        //
        // return res.status(201).json({
        //     accessToken: newAccessToken,
        //     message: "Token refreshed succesfully"
        // })
        return res.json({
            accessToken: newAccessToken,
        })

    } catch (err) {
        // console.log("Error in /regenerate-access-token route", err)
        // return res.status(500).json({message: "Internal server Error"})
        return res.status(500).json({message: `Error from regenerate token ${err}`})
    }
})


router.post("/logout", async (req, res) => {
    // We have to clear the cookies in the browser
    // Get the refreshToken in cookies
    /*  const refreshToken = req.cookies.refreshToken

      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN)
      const seller = Seller.findOne({_id: decode.id})
      seller.refreshToken = null
      await seller.save()
      res.clearCookie("refreshToken")
      return res.status(201).json({message: "User logged out succesfully"})*/

    const refreshToken = req.cookies.refreshToken
    if (!refreshToken) {
        return res.json({message: "Already logged out"})
    }

    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN)
        let user = await SellerSchema.findById(decoded.id)
        if (!user) {
            user = await BuyerSchema.findById(decoded.id)
        }
        if (user) {


            user.refreshToken = null
            await user.save()
        }
        res.clearCookie("refreshToken")
        return res.json({message: "User logged out successfully"})

    } catch (e) {
        console.log("logout route")
        return res.status(500).json({message: "Internal server error"})

    }
})
