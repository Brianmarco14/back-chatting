import { Hono } from "hono";
import { ServerController } from "../controllers/server.controller";
import { MessageRepository } from "../repositories/message.repository";

const chatRoutes = new Hono();
const serverController = new ServerController()

chatRoutes.get('/servers', serverController.index)
    .get('/servers/:id/channels', serverController.showChannel)
    .get('/channels/:id/messages', async (c) => {
        const channelId = Number(c.req.param('id'));
        const history = await MessageRepository.findByChannelId(channelId);
        return c.json({
            data: history
        });
    });

export default chatRoutes