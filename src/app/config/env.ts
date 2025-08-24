import dotenv from "dotenv";

dotenv.config();

interface IEnvConfig {
   PORT: string;
   DB_URL: string;
   NODE_ENV: "development" | "production";
   BCRYPT_SALT_ROUNDS: string;
   JWT_EXPIRES_IN: string;
   JWT_ACCESS_SECRET: string;
   SUPER_ADMIN_EMAIL: string;
   SUPER_ADMIN_PASSWORD: string;
   JWT_REFRESH_EXPIRES_IN: string;
   JWT_REFRESH_SECRET: string;
   GOOGLE_CALLBACK_URL: string;
   GOOGLE_CLIENT_ID: string;
   GOOGLE_CLIENT_SECRET: string;
   FRONTEND_URL: string;
   EXPRESS_SESSION_SECRET: string;
}

const envConfigFunction = (): IEnvConfig => {
   const envRequiredVariable: string[] = [
      "PORT",
      "DB_URL",
      "NODE_ENV",
      "JWT_ACCESS_SECRET",
      "BCRYPT_SALT_ROUNDS",
      "JWT_EXPIRES_IN",
      "JWT_REFRESH_EXPIRES_IN",
      "JWT_REFRESH_SECRET",
      "GOOGLE_CLIENT_SECRET",
      "GOOGLE_CALLBACK_URL",
      "GOOGLE_CLIENT_ID",
      "FRONTEND_URL",
      "EXPRESS_SESSION_SECRET",
   ];
   envRequiredVariable.forEach((key) => {
      if (!process.env[key]) {
         throw new Error(`Missing required variable ${key}`);
      }
   });
   return {
      PORT: process.env.PORT as string,
      DB_URL: process.env.DB_URL as string,
      NODE_ENV: process.env.NODE_ENV as "development" | "production",
      BCRYPT_SALT_ROUNDS: process.env.BCRYPT_SALT_ROUNDS as string,
      JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN as string,
      JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET as string,
      SUPER_ADMIN_EMAIL: process.env.SUPER_ADMIN_EMAIL as string,
      SUPER_ADMIN_PASSWORD: process.env.SUPER_ADMIN_PASSWORD as string,
      JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN as string,
      JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET as string,
      GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET as string,
      GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID as string,
      GOOGLE_CALLBACK_URL: process.env.GOOGLE_CALLBACK_URL as string,
      EXPRESS_SESSION_SECRET: process.env.EXPRESS_SESSION_SECRET as string,
      FRONTEND_URL: process.env.FRONTEND_URL as string,
   };
};

export const envVars = envConfigFunction();
