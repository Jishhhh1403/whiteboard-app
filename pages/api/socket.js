import { Server } from "socket.io";

export default function handler(req, res) {
  if (!res.socket.server.io) {
    console.log("🔌 Starting Socket.IO server...");

    const io = new Server(res.socket.server, {
      path: "/api/socket_io", // custom path to avoid conflicts
      addTrailingSlash: false,
    });

    io.on("connection", (socket) => {
      console.log("✅ A user connected:", socket.id);

      // When someone draws
      socket.on("draw", (data) => {
        // Broadcast to all others
        socket.broadcast.emit("draw", data);
      });

      socket.on("disconnect", () => {
        console.log("❌ User disconnected:", socket.id);
      });
    });

    res.socket.server.io = io;
  }

  res.end();
}
