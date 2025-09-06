import { FastifyReply, FastifyRequest } from "fastify";
import { auth } from "../auth.js";

export async function authMiddleware(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const toFetchHeaders = (h: FastifyRequest["headers"]): Headers => {
    const headers = new Headers();
    for (const [key, value] of Object.entries(h)) {
      if (Array.isArray(value)) {
        for (const v of value) headers.append(key, v);
      } else if (value !== undefined) headers.set(key, String(value));
    }
    return headers;
  };

  const session = await auth.api.getSession({
    headers: toFetchHeaders(request.headers),
  });

  if (!session) {
    reply.code(401).send({ error: "Unauthorized" });
    return;
  }

  // Add user to request for use in route handlers
  (request as any).user = session.user;
}
