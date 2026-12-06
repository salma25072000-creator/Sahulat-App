
import { Server } from "socket.io";
import { Server as HttpServer } from "http";
import * as jwt from "jsonwebtoken";

let io: Server;

export const initializeSocket = (server: HttpServer) => {
  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const secret = process.env.JWT_SECRET;

      if (!secret) {
        return next(new Error("JWT_SECRET is missing"));
      }

      const decoded = jwt.verify(token, secret) as {
        id: string;
        role: string;
      };

      socket.data.user = decoded;
      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.data.user.id;

    socket.join(`user:${userId}`);

    if (socket.data.user.role === "Provider") {
      socket.join("providers");
    }

    if (socket.data.user.role === "Admin") {
      socket.join("admins");
    }

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${userId}`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.IO has not been initialized");
  }

  return io;
};
