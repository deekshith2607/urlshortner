import mongoose from "mongoose"


const urlSchema = new mongoose.Schema({
    url:{type: String,
         required: true,

    },
    shortCode:{type: String,
               required: true,
               unique: true
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    clickCount:{
        type: Number,
        default: 0
    }
},
{
    timestamps:true
})

const urlModel = mongoose.model("url", urlSchema)
export default urlModel