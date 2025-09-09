import { catchAsyncErrors } from "./catchAsyncErrors.js";
import jwt from "jsonwebtoken";
import {User} from "../models/userModel.js";
import ErrorHandler from "./errorMiddlewares.js";


export const isAuthenticated = catchAsyncErrors(async (req, res, next) => {
    const {token}=req.cookies;
    if(!token){
        return next(new Error("User is not Authenticated.",400));
    }
    const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY);
    req.user=await User.findById(decoded.id);
    next();
});

export const isAuthorized=(...roles)=>{
    return(req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return next(new ErrorHandler(` User with this Role: (${req.user.role}) is not allowed to access this resource`,403));
        }
        next();
    };
};