import mongoose from "mongoose";
import User from "./User";


const Program = new mongoose.Schema({
    user : {
        type:mongoose.Model.ObjectId,
        ref:User,
required:true
    },
    isAprooved:{
        type: Boolean,
        default:false,

    },
    description:{
        type:String,
        required:true,
    },
    
})