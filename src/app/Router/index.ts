import { Router } from "express";
import { UserRouter } from "../modules/user/user.route";
import { authRouter } from "../modules/auth/auth.route";

export const router = Router();

const modulesRoutes = [
   {
      path: "/user",
      route: UserRouter,
   },
   {
      path: "/auth",
      route: authRouter,
   },
];

modulesRoutes.forEach((route) => {
   router.use(route.path, route.route);
});
