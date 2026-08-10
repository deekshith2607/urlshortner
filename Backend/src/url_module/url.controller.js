import {nanoid }from "nanoid"
import urlModel from "./url.modle.js"

const shortenUrl = async (req,res) =>{
    try{
        
    const {originalUrl ,userId} = req.body

    if(!originalUrl ){
        return res.status(400).json({
            message: "originalUrl and required",
            success: false
        })
    }

    const existingUrl = await urlModel.findOne({originalUrl})
    if(existingUrl){
        return res.status(200).json({
            message: "URL already exists",
            success: true,
            data: existingUrl
        })
    }

    //check if the originalUrl is valid
    if (!originalUrl.match(/^https?:\/\/.+/)) {
        return res.status(400).json({
            message: "Invalid originalUrl",
            success: false
        })
    }

    //crete a short code for the originalUrl

    const shortcode = nanoid(6);
    if(!shortcode){
        return res.status(500).json({
            message: "Failed to generate shortcode",
            success: false
        })
    }

   const newUrl = await urlModel.create({
        url:originalUrl,
        shortCode: shortcode,
        createdBy: userId,
        clickCount: 0
    })

    return res.status(201).json({
        message: "URL shortened successfully",
        success: true,
        data: newUrl
    })

    }
    catch(error){
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message
        })
    }
}

const redirectUrl = async( req,res) =>{
    try{
        const {shortUrl} = req.params
        console.log(shortUrl)

        const url = await urlModel.findOne({shortCode: shortUrl})

        console.log(url)
        if(!url){
            return res.status(404).json({
                message: "URL not found",
                success: false
            })
        }

        url.clickCount++;
        await url.save();

        return res.status(302).redirect(url.url)
    }
    catch(error){
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message
        })
    }
}

const seeUrlInfo = async (req,res) =>{
    try{
        const {shortUrl} = req.params
        if(!shortUrl){
            return res.status(400).json({
                message: "shortUrl is required",
                success: false
            })
        }

        const url = await urlModel.findOne({shortCode: shortUrl})
        if(!url){
            return res.status(404).json({
                message: "URL not found",
                success: false
            })
        }

        return res.status(200).json({
            message: "URL info retrieved successfully",
            success: true,
            data: url
        })
    }
    catch(error){
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message
        })
    }
}


const getAllUrl = async() => {

   try{
     const {userId} = req.body

   const allUrls = await urlModel.find({ createdBy : userId})

   res.status(200).json({
    message:"Urls hetched..",
    success:true,
    data: allUrls
   })

   }
   catch(error){
    res.status(500).json({
        message:"intenal server error",
        succes:false
    })
   }


}
export {shortenUrl,redirectUrl,seeUrlInfo,getAllUrl}