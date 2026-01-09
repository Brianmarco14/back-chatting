import { Context } from "hono";
import { UserRepository } from "../repositories/user.repository";
import { sign } from 'hono/jwt';

export class AuthController {
    private userRepository: UserRepository
    constructor() {
        this.userRepository = new UserRepository()
        this.login = this.login.bind(this)
        this.register = this.register.bind(this)
    }

    async register(c: Context) {
        const body = await c.req.json();
        const hashedPassword = await Bun.password.hash(body.password);
        await this.userRepository.create({ ...body, password: hashedPassword })
        return c.json({ message: 'User registered' }, 201);
    }

    async login(c: Context) {
        const body = await c.req.json();
        const user = await this.userRepository.findByEmail(body.email)
        if (!user || !(await Bun.password.verify(body.password, user.password))) {
            return c.json({ error: 'Invalid credentials' }, 401);
        }

        const token = await sign({ id: user.id, username: user.username }, 'SECRET_KEY');
        return c.json({
            token,
            user: {
                id: user.id,
                username: user.username
            }
        });
    }
}