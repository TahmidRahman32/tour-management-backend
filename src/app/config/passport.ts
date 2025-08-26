// import { Strategy as googleStrategy, VerifyCallback } from "passport-google-oauth2";
// import { envVars } from "./env";
// import passport, { use } from "passport";
// import User from "../modules/user/user.model";
// import { Role } from "../modules/user/user.interface";

// passport.use(
//    new googleStrategy(
//       {
//          clientID: envVars.GOOGLE_CLIENT_ID,
//          clientSecret: envVars.GOOGLE_CLIENT_SECRET,
//          callbackURL: envVars.GOOGLE_CALLBACK_URL,
//       },
//       async (accessToken: string, refreshToken: string, profile: any, done: VerifyCallback) => {
//          try {
//             const email = profile.email?.[0].values;
//             if (!email) {
//                return done(null, false, { message: "No email found" });
//             }

//             let user = await User.findOne({ email });

//             if (!user) {
//                user = await User.create({
//                   email,
//                   name: profile.displayName,
//                   picture: profile.photos?.[0].values,
//                   role: Role.USER,
//                   isVerified: true,
//                   auth: [
//                      {
//                         provider: "google",
//                         providerId: profile.id,
//                      },
//                   ],
//                });
//             }

//             return done(null, user);
//          } catch (error) {
//             console.log("google strategy Error", error);
//             return done(error);
//          }
//       }
//    )
// );

// passport.serializeUser(async (user: any, done: (err: any, id?: unknown) => void) => {
//    done(null, user._id);
// });

// passport.deserializeUser(async (id: string, done: any) => {
//    try {
//       const user = await User.findById(id);
//       done(null, user)
//    } catch (error) {
//       done(error)
//    }
// });

/* eslint-disable @typescript-eslint/no-explicit-any */
import passport from "passport";
import { Strategy as GoogleStrategy, Profile, VerifyCallback } from "passport-google-oauth20";
import { Role } from "../modules/user/user.interface";
import httpStatus from "http-status-codes";
import { envVars } from "./env";
import User from "../modules/user/user.model";
import { Strategy as localStrategy } from "passport-local";
import AppError from "../errorHelpers/appError";
import bcryptjs from "bcryptjs";

passport.use(
   new localStrategy(
      {
         usernameField: "email",
         passwordField: "password",
      },
      async (email: string, password: string, done) => {
         try {
            const isUserExist = await User.findOne({ email });

            if (!isUserExist) {
               return done(null, false, { message: "user does not exist" });
            }
            // if (!isUserExist) {
            //    return done("user does not exist");
            // }

            const isGoogleAuthenticated = isUserExist.auth.some((providerObject) => providerObject.provider === "google");

            if (isGoogleAuthenticated && !isUserExist.password) {
               return done(null, false, { message: "You have authenticated through Google.so if you want to login with credentials, then at first login with google and set a password for your Gmail then you can login with email and password" });
            }
            const isPasswordMatch = await bcryptjs.compare(password as string, isUserExist.password as string);
            if (!isPasswordMatch) {
               return done(null, false, { message: "password does not match" });
            }

            return done(null, isUserExist);
         } catch (error) {
            console.log(error);
            done(error);
         }
      }
   )
);

passport.use(
   new GoogleStrategy(
      {
         clientID: envVars.GOOGLE_CLIENT_ID,
         clientSecret: envVars.GOOGLE_CLIENT_SECRET,
         callbackURL: envVars.GOOGLE_CALLBACK_URL,
      },
      async (accessToken: string, refreshToken: string, profile: Profile, done: VerifyCallback) => {
         try {
            const email = profile.emails?.[0].value;

            if (!email) {
               return done(null, false, { mesaage: "No email found" });
            }

            let user = await User.findOne({ email });

            if (!user) {
               user = await User.create({
                  email,
                  name: profile.displayName,
                  picture: profile.photos?.[0].value,
                  role: Role.USER,
                  isVerified: true,
                  auths: [
                     {
                        provider: "google",
                        providerId: profile.id,
                     },
                  ],
               });
            }

            return done(null, user);
         } catch (error) {
            console.log("Google Strategy Error", error);
            return done(error);
         }
      }
   )
);

// frontend localhost:5173/login?redirect=/booking -> localhost:5000/api/v1/auth/google?redirect=/booking -> passport -> Google OAuth Consent -> gmail login -> successful -> callback url localhost:5000/api/v1/auth/google/callback -> db store -> token

// Bridge == Google -> user db store -> token
//Custom -> email , password, role : USER, name... -> registration -> DB -> 1 User create
//Google -> req -> google -> successful : Jwt Token : Role , email -> DB - Store -> token - api access

passport.serializeUser((user: any, done: (err: any, id?: unknown) => void) => {
   done(null, user._id);
});

passport.deserializeUser(async (id: string, done: any) => {
   try {
      const user = await User.findById(id);
      done(null, user);
   } catch (error) {
      console.log(error);
      done(error);
   }
});
