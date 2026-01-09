import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";

interface CreateUser {
    username: string
    email: string
    password: string
}

export class UserRepository {
    async findByEmail(email: string) {
        const result = await db.select().from(users).where(eq(users.email, email));
        return result[0];
    }

    async create(data: CreateUser) {
        return await db.insert(users).values(data);
    }
}