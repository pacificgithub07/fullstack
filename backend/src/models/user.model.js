import mongoose from "mongoose";

const userSchema = mongoose.Schema(
    {
        name:{
            type:String,
            required:[true ,'please add name']
        },
        email:{
            type:String,
            required:[true ,"Enter a email"],
            unique:true
        },
        password:{
            type:String,
            required:[true,"Enter a password"],

        },
    },
    {
        timestamps:true
    }
)

const User = mongoose.model('User',userSchema);

export default User;