import Fastify, {
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
} from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";

// Import routes and middleware
import { authRoutes } from "./routes/auth.js";
import { authMiddleware } from "./middleware/auth.js";

// Create Fastify instance
const fastify: FastifyInstance = Fastify({
  logger: {
    level: process.env.NODE_ENV === "production" ? "info" : "debug",
  },
});

// Register plugins
async function registerPlugins() {
  // Security
  await fastify.register(helmet);

  // CORS
  await fastify.register(cors, {
    origin: ["http://localhost:3000", "https://trackmynetworth.in"],
    credentials: true,
  });

  // Rate limiting
  await fastify.register(rateLimit, {
    max: 100,
    timeWindow: "1 minute",
  });

  // Swagger (OpenAPI)
  await fastify.register(swagger, {
    openapi: {
      info: {
        title: "TrackMyNetworth API",
        version: "1.0.0",
      },
      servers: [{ url: "http://localhost:3001" }],
      components: {
        securitySchemes: {
          cookieAuth: {
            type: "apiKey",
            in: "cookie",
            name: "auth_session",
            description: "Session cookie set by Better Auth",
          },
        },
      },
    },
  });
  await fastify.register(swaggerUI, {
    routePrefix: "/docs",
  });
}

// Register routes
async function registerRoutes() {
  // Health check
  await fastify.get(
    "/health",
    {
      schema: {
        tags: ["system"],
        summary: "Health check",
        response: {
          200: {
            type: "object",
            properties: {
              status: { type: "string", example: "ok" },
              timestamp: { type: "string", format: "date-time" },
            },
            required: ["status", "timestamp"],
          },
        },
      },
    },
    async () => {
      return { status: "ok", timestamp: new Date().toISOString() };
    },
  );

  // Register auth routes
  await authRoutes(fastify);

  // Register protected routes with auth middleware
  await fastify.register(async function (fastify) {
    await fastify.addHook("preHandler", authMiddleware);
  });
}

// Start server
async function start() {
  try {
    await registerPlugins();
    await registerRoutes();

    const port = Number(process.env.PORT) || 3001;
    const host = process.env.HOST || "0.0.0.0";

    await fastify.listen({ port, host });
    console.log(`🚀 API server running on http://${host}:${port}`);
    console.log("🚀 ~ start ~ fastify.printRoutes();:", fastify.printRoutes());
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on("SIGINT", async () => {
  try {
    await fastify.close();
    console.log("Server closed gracefully");
    process.exit(0);
  } catch (err) {
    console.error("Error closing server:", err);
    process.exit(1);
  }
});

// Start the server
if (import.meta.url === `file://${process.argv[1]}`) {
  start();
}

export { fastify };
