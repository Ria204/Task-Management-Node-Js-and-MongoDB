import { Model } from "mongoose";
import { userRole } from "./auth.constants";

export type LoginT = {
    email : string,
    password : string
};

export type UserT = {
_id: string;
  name: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: Date;
  city: string;
  pinCode: string;
  addressLine1: string;
  addressLine2: string;
  password: string;
  role: userRoleT;
  createdAt: Date;
  updatedAt: Date;
};

//Custom Method
export interface userModel extends Model<UserT>{
    isUserExists(email : string) : Promise<UserT>;
    isPasswordMatched(plainTextPassword : string , hashPassword : string) : Promise<boolean>
};

export type userRoleT = keyof typeof userRole