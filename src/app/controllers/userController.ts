import { userModel } from "../models/userModel";
import HttpStatus from "http-status";
import { Request } from "express";
import { Response } from "express";
import bcrypt from "bcrypt";
import { verifyMail } from "../emailVerification/mailVerify";
import jwt from "jsonwebtoken";
import config from "../config";
import { runInNewContext } from "node:vm";

//signing up the user
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { username, password, email } = req.body;

    //if fields are missing
    if (!username || !password || !email) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: "All fields are required",
      });
    }

    //if user already exists
    const userExists = await userModel.findOne({ email });
    if (userExists) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: "User already registered",
      });
    }

    //hashing the password (protecting)
    const hashPassword = await bcrypt.hash(password , 10);

    //register user
    const user = await userModel.create({
      username,
      password : hashPassword,
      email
    });

    //verifying the user via email verification(nodemailer)
    const token  = jwt.sign({id : user._id}, config.secret_key as string, {expiresIn : "10m"});
    verifyMail(token,email);

     //asigning token value to user token value
    user.token = token;


    return res.status(HttpStatus.CREATED).json({
      success: true,
      message: "User created successfully",
      data : user
    });
  } catch (error) {
    console.log(error);
  }
};

//login in the user
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    //if email or password are missing
    if (!email || !password) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: "Email and password are required",
      });
    }

    //finding the user with email
    const user = await userModel.findOne({ email });

    //if user not exists
    if (!user) {
      return res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    //if password is not correct
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    //if user email not verify
    /* if (!user.isVerified) {
      return res.status(HttpStatus.FORBIDDEN).json({
        success: false,
        message: "Please verify your email before logging in",
      });
    } */

    user.isLoggedIn = true;
    user.isVerified = true;
    await user.save();

    return res.redirect("/list");
  } catch (error) {
    console.log(error);
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).render("login", {
      message: "Something went wrong. Please try again.",
    });
  }
};

//change password
export const changePassword = async (req: Request, res: Response) =>{
    try {
        const {currentPassword, newPassword} = req.body;
        const id = req.params.id;
        const user = await userModel.findById(id);
        
        //user not exists
        if(!user){
            return res.status(HttpStatus.NOT_FOUND).json({
            success: false,
            message: "User not found",
        })
        };

        const validPassword = await bcrypt.compare(currentPassword, user.password);

        //if current password user enters and the password register on our DB doesn't match
        if(!validPassword){
            return res.status(HttpStatus.NOT_FOUND).json({
            success: false,
            message: "Password doesn't match",
        })
        };

        const hashPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashPassword;

        await user.save();

        res.status(HttpStatus.OK).json({
            success: true,
            message: "Password changed successfully",
        });
    }

     catch (error) {
        console.log(error);
    }
};
