import { email } from "zod";
import { envVars } from "../config/env";
import User from "../modules/user/user.model";
import bcryptjs from "bcryptjs";
import { IauthProvider, IUser, Role } from "../modules/user/user.interface";
export const seedSuperAdmin = async () => {
   try {
      const isSuperAdminExist = await User.findOne({ email: envVars.SUPER_ADMIN_EMAIL });

      if (isSuperAdminExist) {
         console.log("super Admin already exist");
         return;
      }
      console.log("try again");

      const authProvider: IauthProvider = {
         provider: "credential",
         providerId: envVars.SUPER_ADMIN_EMAIL,
      };
      const hashPassword = await bcryptjs.hash(envVars.SUPER_ADMIN_PASSWORD, Number(envVars.BCRYPT_SALT_ROUNDS));
      const payload: IUser = {
         name: "Super Admin",
         email: envVars.SUPER_ADMIN_EMAIL,
         role: Role.SUPER_ADMIN,
         password: hashPassword,
         isVerified: true,
         auth: [authProvider],
      };

      const SuperAdmin = await User.create(payload);
      console.log("Super Admin created successfully! \n");

      console.log(SuperAdmin);
   } catch (error) {
      console.log(error);
   }
};
