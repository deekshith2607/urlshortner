import redis from "../config/redis.js"
import { createAccessToken, createRefreshToken } from "./auth.utils.js"
import userModel from "./user.model.js"
import bcrypt from "bcrypt"


const registerContoller = async (req,res)=>{

const {email ,passwrd} = req.body

try{
    //check email in db
const isExists = await userModel.find(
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

    const paswordHash = await bcrypt.hash(passwrd ,10)

    if(!paswordHash){
        return res.status(500).json({
            message: "internal server error",
            success:false

        })
    }

    //create user

    const user = userModel.create({
        email:email,
        passwordHash:paswordHash
    })

    if(user){
        res.status(201).json({
            message:"user created succesfully",
            success:true
        })
    }
}
catch(error){
    res.status(400).json({
        message:"internal sevver error",
        success:false
    })
}

}

const loginController = async (req,res)=>{

    try{

        const {email ,password} = req.body

        //check if user exit ar not

        const user = await userModel.find({email:email})

        if(user){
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

        //create jwt
            const accessToken = await createAccessToken()

            const refreshToken = await createRefreshToken()


        //resis set user
           await redis.set(
                    `refresh:${user._id}`,
                    refreshToken
             );

        // give assess

             res.staus(200).json({
                mssage:"Login succcessfull",
                succes:true,
                accessToken : accessToken
             })


    }
    catch(error){
        res.status(500).json({
            message:"internal server error",
            succes:false
        })
    }
}

export { registerContoller , loginController}