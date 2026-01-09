import { Hono } from 'hono'
import { createBunWebSocket } from 'hono/bun' // Tetap gunakan ini
import type { ServerWebSocket } from 'bun'
import { cors } from 'hono/cors'
import { MessageRepository } from './repositories/message.repository'
import authRoutes from './routes/auth.route'
import chatRoutes from './routes/chat.route'

const app = new Hono()

// 1. Inisialisasi helper websocket khusus Bun
const { upgradeWebSocket, websocket } = createBunWebSocket()

app.use('/*', cors())
app.route('/auth', authRoutes)
app.route('/chat', chatRoutes);
app.get('/ws', upgradeWebSocket((c) => {
  const channelId = c.req.query("channelId") || "1"
  const userId = Number(c.req.query("userId")) || 0

  return {
    onOpen(evt, ws) {
      // Casting 'ws.raw' ke ServerWebSocket agar method .subscribe muncul
      const raw = ws.raw as ServerWebSocket
      raw.subscribe(channelId)
      console.log(`✅ User ${userId} join channel ${channelId}`)
    },

    async onMessage(evt, ws) {
      const raw = ws.raw as ServerWebSocket
      try {
        const data = JSON.parse(evt.data as string)

        // Simpan ke Database
        const messageId = await MessageRepository.create({
          channelId: Number(channelId),
          userId: userId,
          content: data.content,
        })

        const messagePayload = JSON.stringify({
          id: messageId,
          content: data.content,
          userId: userId,
          username: data.username,
          createdAt: new Date().toISOString(),
        })

        // Broadcast ke semua di channel tersebut
        raw.publish(channelId, messagePayload)

        // Kirim balik ke pengirim (Echo)
        ws.send(messagePayload)

      } catch (err) {
        console.error("❌ Error onMessage:", err)
      }
    },

    onClose(evt, ws) {
      const raw = ws.raw as ServerWebSocket
      raw.unsubscribe(channelId)
      console.log(`ℹ️ User ${userId} keluar`)
    }
  }
}))

// 2. EXPORT PENTING: Bun memerlukan objek 'websocket' ini
export default {
  port: 3000,
  fetch: app.fetch,
  websocket: websocket // JANGAN (app as any).websocket, gunakan dari helper di atas
}