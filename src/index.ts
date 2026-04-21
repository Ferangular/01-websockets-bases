import index from '../public/index.html';

const server = Bun.serve({
    // CTRL + BARRA ESPACIADORA -> VEMOS LOS METODOS
    port: 3100,
    routes:{
      '/': index,
    },
    fetch(req, server) {
        const url = new URL(req.url);

        if (url.pathname === '/ws') {
            if (server.upgrade(req)) return;
            return new Response('WebSocket upgrade failed', { status: 400 });
        }

        if (url.pathname === '/favicon.ico') {
            return new Response(null, { status: 204 });
        }

        return new Response('Not found', { status: 404 });
    },
    websocket: {
        message(ws, message) {
            console.log("WebSocket message",ws, message);
        }, // a message is received
        open(ws) {
            console.log("WebSocket opened");
        }, // a socket is opened
        close(ws, code, message) {
            console.log("WebSocket closed");
        }, // a socket is closed
        // drain(ws) {}, // the socket is ready to receive more data
    }, // handlers
});

console.log("Server started on ", server.url);
