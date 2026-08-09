import redis from "../config/redis.js"
import { createAccessToken, createRefreshToken } from "./auth.utils.js"
import userModel from "./user.model.js"
import bcrypt from "bcrypt"

//register controller
const registerContoller = async (req,res)=>{

const {name ,email ,password} = req.body

try{
    //check email in db
const isExists = await userModel.findOne(
    {
        email: email
    })

    if(isExists){
        return res.status(400).json({
            message: "user already exists",
            success:false


        })
    }

    // create password hash

    const passwordHash = await bcrypt.hash(password ,10)

    if(!passwordHash){
        return res.status(500).json({
            message: "internal server error",
            success:false
            

        })
    }

    //create user

    const user = await userModel.create({
        name:name,
        email:email,
        passwordHash:passwordHash
    })

    if(user){
        return res.status(201).json({
            message:"user created succesfully",
            success:true
        })
    }
}
catch(error){
    res.status(500).json({
        message:"internal sevver error",
        success:false,
        error:error.message
    })
}

}

//login controller
const loginController = async (req,res)=>{

    try{

        const {email ,password} = req.body

        //check if user exit ar not

        const user = await userModel.findOne({email:email})

        if(!user){
            return res.status(400).json({
                mesage:"user doesn't exits",
                success:false
            })
        }

        //compare password

        const isPasswordValid = await bcrypt.compare(password ,user.passwordHash)

        if(!isPasswordValid){
            return res.status(400).json({
                message:"invalid password",
                succes: false
            })
        }

       const isblacklisted = await redis.get(`blacklist:${user._id}`)

        if(isblacklisted){
            return res.status(400).json({
                message:"token is blacklisted",
                success:false
            })
        }

        //create jwt
            const accessToken = await createAccessToken(user)

            const refreshToken = await createRefreshToken(user)


        //resis set user
           await redis.set(
                    `refresh:${user._id}`,
                    refreshToken
             );

        // give assess

             res.status(200).json({
                message:"Login succcessfull",
                success:true,
                accessToken : accessToken
             })


    }
    catch(error){
        res.status(500).json({
            message:"internal server error",
            success:false,
            error:error.message
        })
        console.log(error)
    }
}

//logout controller
const logoutController = async (req,res)=>{
    try{
        const userId = req.userId
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "unauthorized",
                success: false
            })
        }

        const token = authHeader.split(" ")[1]

        if (!token) {
            return res.status(401).json({
                message: "unauthorized",
                success: false
            })
        }

        await redis.del(`refresh:${userId}`)

        await redis.set(`blacklist:${userId}`, token , { expiresIn: "7d" })

        res.status(200).json({
            message:"Logout successful",
            success:true
        })
    }
    catch(error){
        res.status(500).json({
            message:"internal server error",
            success:false,
            error:error.message
        })
        console.log(error)
    }
}

const refreshTokenController = async (req,res)=>{
    try{
        const userId = req.userId

        const refreshToken = await redis.get(`refresh:${userId}`)

        if(!refreshToken){
            return res.status(401).json({
                message:"unauthorized",
                success:false
            })
        }

        const newAccessToken = await createAccessToken({ _id: userId })
        const newRefreshToken = await createRefreshToken({ _id: userId })

      await  redis.set(`blacklist:${userId}`, refreshToken , { expiresIn: "7d" })

      await  redis.del(`refresh:${userId}`)

      await  redis.set(`refresh:${userId}`, newRefreshToken , { expiresIn: "7d" })



        res.status(200).json({
            message:"Access token refreshed successfully",
            success:true,
            accessToken:newAccessToken
        })
    }
    catch(error){
        res.status(500).json({
            message:"internal server error",
            success:false,  
            error:error.message
        })
        console.log(error)
    }
}

export { registerContoller , loginController, logoutController, refreshTokenController}