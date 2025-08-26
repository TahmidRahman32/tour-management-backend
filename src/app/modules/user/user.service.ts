import AppError from "../../errorHelpers/appError";
import { IauthProvider, isActive, IUser, Role } from "./user.interface";
import User from "./user.model";
import httpStatus from "http-status-codes";
import bcryptjs from "bcryptjs";
import { envVars } from "../../config/env";
import { JwtPayload } from "jsonwebtoken";
const createUser = async (payload: Partial<IUser>) => {
   const { email, password, ...rest } = payload;

   const isUserExist = await User.findOne({ email });

   // if (isUserExist) {
   //    throw new AppError(httpStatus.BAD_REQUEST, "User Already Exist");
   // }

   const hashedPassword = await bcryptjs.hash(password as string, Number(envVars.BCRYPT_SALT_ROUNDS));

   // const isPasswordMatch = await bcryptjs.compare(password as string, hashedPassword);
   // console.log(isPasswordMatch);

   const authProvider: IauthProvider = { provider: "credential", providerId: email! };

   const user = await User.create({
      email,
      password: hashedPassword,
      auth: [authProvider],
      ...rest,
   });
   return user;
};

const updateUser = async (userId: string, payload: Partial<IUser>, decodedToken: JwtPayload) => {
   const ifUserExist = await User.findById(userId);
   if (!ifUserExist) {
      throw new AppError(httpStatus.NOT_FOUND, "User Not Found");
   }

   if (payload.role) {
      if (decodedToken.role === Role.USER || decodedToken.role === Role.GUIDE) {
         throw new AppError(httpStatus.FORBIDDEN, "you are not authorized");
      }
      if (decodedToken.role === Role.SUPER_ADMIN && decodedToken.role === Role.ADMIN) {
         throw new AppError(httpStatus.FORBIDDEN, "you are not authorized");
      }
   }
   if (payload.isActive || payload.isDelete || payload.isActive) {
      if (decodedToken.role === Role.USER || decodedToken.role === Role.GUIDE) {
         throw new AppError(httpStatus.FORBIDDEN, "you are not authorized");
      }
   }
   if (payload.password) {
      payload.password = await bcryptjs.hash(payload.password, Number(envVars.BCRYPT_SALT_ROUNDS));
   }

   const newUpdateUser = await User.findByIdAndUpdate(userId, payload, { new: true, runValidators: true });

   return newUpdateUser;
};

const getAllUsers = async () => {
   const users = await User.find({});

   const totalUsers = await User.countDocuments();

   return {
      data: users,
      meta: {
         Total: totalUsers,
      },
   };
};

export const UserService = {
   createUser,
   getAllUsers,
   updateUser,
};
