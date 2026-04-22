import {SERVER_CONFIG} from "./config/server-config.ts";
import indexHtml from "../public/index.html";
import {generateUuid} from "./utils/generate-uuid.ts";
import type {WebSocketData} from "./types/webSocketData.ts";
import {handleMessage} from "./handlers/message.handler.ts";

export const createServer = () => {
    return Bun.serve<WebSocketData>({
        port: SERVER_CONFIG.port,
        routes: {
            "/": indexHtml
        },
        fetch(req, server) {
            // Identificar nuestros clientes
            const clientId = generateUuid();
            const upgraded = server.upgrade(req, {
                data: {clientId},
            })

            if (upgraded) {
                return undefined;
            }

            return new Response("Upgrade failed", {status: 500});
        }, // upgrade logic
        websocket: {
            message(ws, message: string) {
                console.log(message);
                const response = handleMessage(message);
                const responseString = JSON.stringify(response);

                if (response.type === 'ERROR') {
                    ws.send(responseString);
                    return;
                }

                if (response.type === 'PARTIES_LIST') {
                    ws.send(responseString);
                    return;
                }

                ws.send(responseString);
                ws.publish(SERVER_CONFIG.defaultChannelName, responseString);
            },
            open(ws) {
                console.log('WebSocket opened', ws.data.clientId);
                ws.subscribe(SERVER_CONFIG.defaultChannelName);
            },
            close(ws) {
                console.log('WebSocket closed', ws.data.clientId);
            },
            drain(ws) {
                console.log('WebSocket drain', ws.data.clientId);
            }
        },
    });
}