import { eq } from "drizzle-orm";
import { db } from "../db";
import { channels, servers } from "../db/schema";

export class ServerRepository {
    async getAll() {
        const result = await db.select().from(servers)
        return result;
    }

    async getChannelByServer(serverId: number) {
        const result = await db.select().from(channels).where(eq(channels.serverId, serverId));
        return result;
    }
}