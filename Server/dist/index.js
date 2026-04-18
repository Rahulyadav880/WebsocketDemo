import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let userSockets = [];
wss.on("connection", (socket) => {
    socket.on("message", (msg) => {
        const parsedMessage = JSON.parse(msg.toString()); //we are saying ts to convert it into string as ws work with only string | binary
        if (parsedMessage.type === "join") { //changed the string into an object
            userSockets.push({
                socket,
                room: parsedMessage.payload.roomId
            });
        }
        if (parsedMessage.type === "chat") { //user may or may not be present so ?
            const currentUserRoomId = userSockets.find((x) => x.socket === socket)?.room; //(?) if no user exists return undefined safely
            for (const user of userSockets) {
                if (user.room === currentUserRoomId) {
                    user.socket.send(parsedMessage.payload.message);
                }
            }
        }
    });
});
//# sourceMappingURL=index.js.map