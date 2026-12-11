import { Server } from "socket.io";
let io;
const setupSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN,
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("disconnect", () => {
      // console.log("Client disconnected:", socket.id);

    });

    // ==== Các sự kiện khác bạn muốn lắng nghe từ client

  })


  return io;
};

export { setupSocket, io };
//