import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const PORT = 3000;

app.use(express.json());

app.get("/home", (req, res) => {
  res.json({
    status: true,
    message: "This is home page",
  });
});

io.on("connection", (socket) => {
  console.log("Backend is connect with socket");
});

httpServer.listen(PORT, () => {
  console.log(`Server is now runnig on http://localhost:${PORT}`);
});
