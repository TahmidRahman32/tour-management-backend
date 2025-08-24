import { NextFunction, Request, Response } from "express";
import AppError from "../errorHelpers/appError";
import { verifiedToken } from "../utils/jwt";
import { envVars } from "../config/env";
import { JwtPayload } from "jsonwebtoken";
import User from "../modules/user/user.model";
import httpStatus from "http-status-codes";
import { isActive } from "../modules/user/user.interface";

export const authCheck =
   (...authRoles: string[]) =>
   async (req: Request, res: Response, next: NextFunction) => {
      try {
         const accessToken = req.headers.authorization;

         if (!accessToken) {
            throw new AppError(402, "no token received");
         }
         const verified = verifiedToken(accessToken, envVars.JWT_ACCESS_SECRET) as JwtPayload;
         
            const isUserExist = await User.findOne({ email: verified.email });
     
         

         if (!isUserExist) {
            throw new AppError(httpStatus.BAD_REQUEST, "User Does Not Exist");
         }
         if (isUserExist.isActive === isActive.BLOCKED || isUserExist.isActive === isActive.INACTIVE) {
            throw new AppError(httpStatus.BAD_REQUEST, `user is ${isUserExist.isActive}`);
         }
         if (isUserExist.isDelete) {
            throw new AppError(httpStatus.BAD_REQUEST, "User is Deleted");
         }

         if (!authRoles.includes(verified.role)) {
            throw new AppError(402, "your not authorized");
         }

         req.user = verifiedToken;

         next();
      } catch (err) {
         next(err);
      }
   };
