import mongoose from "mongoose";
const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Db connected succesfully")
    }
    catch(err){
        console.log({
            messae : "connection failed",
            error: err
        })
    }
}

export default connectDb