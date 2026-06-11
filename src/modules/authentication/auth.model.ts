import { model, Schema } from "mongoose";
import { userModel, UserT } from "./auth.interface";
import bcrypt from "bcrypt";
import config from "../../app/config";

const userSchema = new Schema<UserT, userModel>({
    name: {
        type : String,
        required : true,
        trim : true,
        maxLength : 100,
    },

    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        match: [/.+@.+\..+/, 'Email must contain an @ and be valid'],
        lowerCase : true,
    },

    phoneNumber : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        match: [/^\d{10}$/, 'Phone number must be exactly 10 digits'],
    },

    dateOfBirth : {
        type : Date,
    },

    city : {
       type : String,
    },
    pinCode : {
       type : String,
    },
    addressLine1 : {
       type : String,
    },
    addressLine2 : {
       type : String,
    },
    password : {
       type : String,
       required : true,
       select : false,
    },

    role : {
        type: String,
        enum : [ "admin", "moderator", "user"],
        default : "user",
    },
},  
    {
        timestamps : true,
    },
);

//Hashing the password before saving to the DB
userSchema.pre("save", async function (){
    if(this.isModified("password")){
        this.password = await bcrypt.hash(
            this.password,
            Number(config.bcrypt_salt_round)
        )
    }
});

//Hiding the password after saving to Db
userSchema.post("save", function(info){
    info.password = "";
});

//Static Methods
userSchema.statics.isUserExists = async function (email : string) {
    return await this.findOne({email}).select("+password")
};

userSchema.statics.isPasswordMatched = async function (
    plainTextPassword : string,
    hashPassword : string
){
    return await bcrypt.compare(plainTextPassword, hashPassword)
};

export const User = model<UserT, userModel>("User", userSchema);