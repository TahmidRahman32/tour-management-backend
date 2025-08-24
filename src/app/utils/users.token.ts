import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../config/env";
import AppError from "../errorHelpers/appError";
import { isActive, IUser } from "../modules/user/user.interface";
import User from "../modules/user/user.model";
import { generateToken, verifiedToken } from "./jwt";
import httpStatus from "http-status-codes";
export const createUserToken = (user: Partial<IUser>) => {
   const jwtPayload = {
      userId: user._id,
      email: user.email,
      role: user.role,
   };
   const accessToken = generateToken(jwtPayload, envVars.JWT_ACCESS_SECRET, envVars.JWT_EXPIRES_IN);

   const refreshToken = generateToken(jwtPayload, envVars.JWT_REFRESH_SECRET, envVars.JWT_REFRESH_EXPIRES_IN);

   return {
      accessToken,
      refreshToken,
   };
};

export const createNewAccessTokenWithRefreshToken = async (refreshToken: string) => {
   const verifyRefreshToken = verifiedToken(refreshToken, envVars.JWT_REFRESH_SECRET) as JwtPayload;

   const isUserExist = await User.findOne({ email: verifyRefreshToken.email });
  
   

   if (!isUserExist) {
      throw new AppError(httpStatus.BAD_REQUEST, "User Does Not Exist");
   }
   if (isUserExist.isActive === isActive.BLOCKED || isUserExist.isActive === isActive.INACTIVE) {
      throw new AppError(httpStatus.BAD_REQUEST, `user is ${isUserExist.isActive}`);
   }
   if (isUserExist.isDelete) {
      throw new AppError(httpStatus.BAD_REQUEST, "User is Deleted");
   }

   const jwtPayload = {
      userId: isUserExist._id,
      email: isUserExist.email,
      role: isUserExist.role,
   };
   const accessToken = generateToken(jwtPayload, envVars.JWT_ACCESS_SECRET, envVars.JWT_EXPIRES_IN);

   return accessToken;
};
