import { eq } from "drizzle-orm";
import { db } from "../db";
import { messages, users } from "../db/schema";

export const MessageRepository = {
    async findByChannelId(channelId: number) {
        const result = await db.select({
            id: messages.id,
            channelId: messages.channelId,
            userId: messages.userId,
            content: messages.content,
            username: users.username
        }).from(messages).innerJoin(users, eq(messages.userId, users.id)).where(eq(messages.channelId, channelId));
        return result;
    },

    async create(data: { channelId: number; userId: number; content: string }) {
        const [result] = await db.insert(messages).values({
            channelId: data.channelId,
            userId: data.userId,
            content: data.content,
        });

        return result.insertId;
    }
};