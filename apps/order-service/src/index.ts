import { clerkPlugin, getAuth } from "@clerk/fastify";
import Fastify from "fastify";
import { shouldBeUser } from "./middleware/authMiddleware.js";

const fastify = Fastify();

fastify.register(clerkPlugin);
fastify.get("/", (request, reply) => {
  return reply.send("order endpoint works.");
});
fastify.get("/test",{preHandler:shouldBeUser}, (request, reply) => {
  
  return reply.send({
    message: "User retrieved successfully",
    userId:request.userId
  });
});

const start = async () => {
  try {
    await fastify.listen({ port: 8001 });
    console.log("order service is running on port 8001");
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};
start();
