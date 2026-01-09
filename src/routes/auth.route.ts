import { Hono } from "hono";
import { AuthController } from "../controllers/auth.controller";

const authRoutes = new Hono();
const controller = new AuthController()

authRoutes.post('/register', controller.register)
    .post('/login', controller.login)

export default authRoutes