import express, { Response, Request } from "express";
import dotenv from "dotenv";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";
import path from "path";
import { SocketEvent, SocketId } from "./types/socket";
import { USER_CONNECTION_STATUS, User } from "./types/user";

dotenv.config();

const app = express();

// ✅ 1. Allow CORS only from your Vercel frontend
app.use(cors({
    origin: process.env.FRONTEND_URL || "*", // Set your Vercel frontend URL here
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// ✅ 2. Serve static files correctly
app.use(express.static(path.join(__dirname, "..", "public")));

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "*",
        methods: ["GET", "POST"]
    },
    maxHttpBufferSize: 1e8,
    pingTimeout: 60000,
});

let userSocketMap: User[] = [];

function getUsersInRoom(roomId: string): User[] {
    return userSocketMap.filter(user => user.roomId === roomId);
}

function getRoomId(socketId: SocketId): string | null {
    return userSocketMap.find(user => user.socketId === socketId)?.roomId || null;
}

function getUserBySocketId(socketId: SocketId): User | null {
    return userSocketMap.find(user => user.socketId === socketId) || null;
}

// ✅ 3. Handle WebSocket Connections
io.on("connection", (socket) => {
    console.log(`New connection: ${socket.id}`);

    socket.on(SocketEvent.JOIN_REQUEST, ({ roomId, username }) => {
        const isUsernameExist = getUsersInRoom(roomId).some(u => u.username === username);
        if (isUsernameExist) {
            io.to(socket.id).emit(SocketEvent.USERNAME_EXISTS);
            return;
        }

        const user = {
            username,
            roomId,
            status: USER_CONNECTION_STATUS.ONLINE,
            cursorPosition: 0,
            typing: false,
            socketId: socket.id,
            currentFile: null,
        };
        userSocketMap.push(user);
        socket.join(roomId);
        socket.broadcast.to(roomId).emit(SocketEvent.USER_JOINED, { user });

        io.to(socket.id).emit(SocketEvent.JOIN_ACCEPTED, { user, users: getUsersInRoom(roomId) });
    });

    socket.on("disconnecting", () => {
        const user = getUserBySocketId(socket.id);
        if (!user) return;
        const roomId = user.roomId;
        socket.broadcast.to(roomId).emit(SocketEvent.USER_DISCONNECTED, { user });
        userSocketMap = userSocketMap.filter(u => u.socketId !== socket.id);
        socket.leave(roomId);
    });

    // ✅ 4. Add Error Handling for WebSocket Disconnects
    socket.on("disconnect", (reason) => {
        console.log(`Socket ${socket.id} disconnected due to: ${reason}`);
    });
});

// ✅ 5. API Route to Test Server
app.get("/", (req: Request, res: Response) => {
    res.send({ message: "Server is running!" });
});

// ✅ 6. Start the Server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
