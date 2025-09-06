import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { auth } from "../auth";

export async function authRoutes(fastify: FastifyInstance) {
  // Better Auth routes (Fetch bridge for Fastify)
  await fastify.route({
    method: ["GET", "POST"],
    url: "/api/auth/*",
    async handler(request, reply) {
      try {
        // Construct request URL
        const url = new URL(request.url, `http://${request.headers.host}`);
        console.log("🚀 ~ handler ~ url:", url);

        // Convert Fastify headers to standard Headers object
        const headers = new Headers();
        Object.entries(request.headers).forEach(([key, value]) => {
          if (value) headers.append(key, value.toString());
        });
        // Create Fetch API-compatible request
        const req = new Request(url.toString(), {
          method: request.method,
          headers,
          body: request.body ? JSON.stringify(request.body) : undefined,
        });
        // Process authentication request
        const response = await auth.handler(req);
        // Forward response to client
        reply.status(response.status);
        response.headers.forEach((value: string, key: string) =>
          reply.header(key, value),
        );
        const responseText = response.body ? await response.text() : "";
        reply.send(responseText);
      } catch (error) {
        console.log("🚀 ~ handler ~ error:", error);
        fastify.log.error(`Authentication Error: ${error}`);
        reply.status(500).send({
          error: "Internal authentication error",
          code: "AUTH_FAILURE",
        });
      }
    },
  });

  // Protected route example - Get current user
  await fastify.get(
    "/api/me",
    {
      schema: {
        tags: ["auth"],
        summary: "Get current user from session",
        security: [{ cookieAuth: [] }],
        response: {
          200: {
            type: "object",
            properties: {
              user: { type: "object" },
            },
            required: ["user"],
          },
          401: {
            type: "object",
            properties: {
              error: { type: "string" },
            },
            required: ["error"],
          },
        },
      },
    },
    async (request: FastifyRequest) => {
      const user = (request as any).user;
      return { user };
    },
  );
}
