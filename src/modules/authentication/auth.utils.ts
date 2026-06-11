import jwt from "jsonwebtoken";

export const createToken = (jwtPayload : {email : string, role : string, userID : string} , secretKey : any, expiresIn : any)=>{
    return jwt.sign(jwtPayload, secretKey, {expiresIn});
};
