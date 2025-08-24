import { Types } from "mongoose";

export enum Role {
   SUPER_ADMIN = "SUPER_ADMIN",
   USER = "USER",
   ADMIN = "ADMIN",
   GUIDE = "GUIDE",
}

export enum isActive {
   ACTIVE = "ACTIVE",
   INACTIVE = "INACTIVE",
   BLOCKED = "BLOCKED",
}

export interface IauthProvider {
   provider: "google" | "credential";
   providerId: string;
}

export interface IUser {
   _id?: string;
   name: string;
   email: string;
   password?: string ;
   phone?: string;
   picture?: string;
   address?: string;
   isActive?: isActive;
   isDelete?: string;
   isVerified?: boolean;
   guides?: Types.ObjectId[];
   bookings?: Types.ObjectId[];
   role: Role;
   auth: IauthProvider[];
}
