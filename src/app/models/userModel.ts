import { Schema, model } from "mongoose";

const userSchema = new Schema({
    username : {
        type : String,
        required : true,
        trim : true,
        maxLength : 100
    },
    password : {
        type : String,
        required : true,
    },
    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        match: [/.+@.+/, "Email must contain an @ sign"]
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    isLoggedIn : {
        type : Boolean,
        default : false
    },
    token : {
        type : String,
        default : null
    },
    otp : {
        type : String,
        default : null
    },
    otpExpiry : {
        type : Date,
        default : null
    }
},
{timestamps : true }
);

export const userModel = model("User", userSchema);