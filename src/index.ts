/**
 * Application entry point.
 * Replace this with your framework of choice (Express, Fastify, Hono, etc.)
 */

const PORT = process.env.PORT ?? 3000

async function bootstrap(): Promise<void> {
  // TODO: Initialize your app here
  // e.g. const app = express()
  //      app.listen(PORT, ...)

  console.log(`🚀 Server running on port ${PORT}`)
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
