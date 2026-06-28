const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

console.log("WebSocket Server berjalan di port 8080");

wss.on("connection", (ws) => {
    console.log("Client terhubung");

    ws.on("message", (message) => {
        console.log("Pesan:", message.toString());

        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on("close", () => {
        console.log("Client terputus");
    });
});