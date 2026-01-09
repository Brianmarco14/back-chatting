import { Context } from "hono"
import { ServerRepository } from "../repositories/server.repository"

export class ServerController {
    private serverRepository: ServerRepository
    constructor() {
        this.serverRepository = new ServerRepository()
        this.index = this.index.bind(this)
        this.showChannel = this.showChannel.bind(this)

    }

    async index(c: Context) {
        const data = await this.serverRepository.getAll()
        return c.json({
            data: data
        })
    }


    async showChannel(c: Context) {
        const serverId = Number(c.req.param('id'));
        const data = await this.serverRepository.getChannelByServer(serverId)
        return c.json({
            data: data
        })
    }
}