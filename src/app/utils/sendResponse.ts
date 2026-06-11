import { Response } from "express";

type ResponseT<T> = {
    status : number,
    success : boolean,
    message? : string,
    data : T
};

export const sendResponse =<T>(res : Response ,data : ResponseT<T>) =>{
    res.json({
        status : data.status,
        success : data.success,
        message : data.message,
        data : data.data
    });
};

