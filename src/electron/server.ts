import { Server } from "socket.io";
import http from 'http'

export function initServer() {
  const server = http.createServer();
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    socket.on('offer', data => {
      socket.broadcast.emit('offer', data);
    });

    socket.on("answer", (data) => {
      socket.broadcast.emit("answer", data);
    });

    socket.on("candidate", (data) => {
      socket.broadcast.emit("candidate", data);
    });
  });

  server.listen(process.env.WS_PORT);

  return io;
}