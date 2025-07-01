import mongoose from "mongoose";
import bcrypt from 'bcryptjs';


const IncomeSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    icon:{
        type:String,
    },
    source:{
        type:String,
        required:true,
    },
    amount:{
        type:Number,
        required:true,
    },
    date:{
        type:Date,
        required:true,
    }
},
{timestamps:true}
)

export default mongoose.model("Income",IncomeSchema);
