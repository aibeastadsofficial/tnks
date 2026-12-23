/**
 * HomeCarey — booking-sync mini service (port 3003).
 *
 * Socket.IO hub that broadcasts booking UI updates. The DATABASE stays the
 * single source of truth: this service only relays "slot:reserved" events that
 * the Next.js booking API fire-and-forgets AFTER its transaction commits.
 *
 * Server → client events:
 *   "slot:reserved"  { serviceId, serviceName, date, timeSlot, timeSlotLabel, reference }
 *   "presence"       { clients: number }
 *
 * HTTP endpoints on the same server:
 *   GET  /health    → { ok: true, clients }
 *   POST /broadcast → { event: "slot:reserved", payload } → io.emit → { ok, clients }
 *
 * NOTE on routing: with socket.io `path: "/"` (required by the Caddy gateway),
 * engine.io's path check (`"/" === req.url.slice(0, 1)`) intercepts EVERY http
 * request on this server, so plain `server.on("request")` handlers never fire.
 * We therefore serve our HTTP routes by wrapping the public `engine.handleRequest`
 * method and letting everything else fall through to engine.io untouched.
 */
import { createServer, type IncomingMessage, type ServerResponse } from "http";
import { Server } from "socket.io";

const PORT = 3003;
const MAX_BODY_BYTES = 64 * 1024;

interface BroadcastBody {
  event?: unknown;
  payload?: unknown;
}

function sendJson(res: ServerResponse, status: number, body: Record<string, unknown>): void {
  const data = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(data),
  });
  res.end(data);
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("Request body too large."));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function handleBroadcast(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    const raw = await readBody(req);
    let body: BroadcastBody;
    try {
      body = JSON.parse(raw) as BroadcastBody;
    } catch {
      sendJson(res, 400, { ok: false, error: "Please send a valid JSON body." });
      return;
    }
    if (body.event !== "slot:reserved" || typeof body.payload !== "object" || body.payload === null) {
      sendJson(res, 400, { ok: false, error: "Unsupported broadcast event." });
      return;
    }
    io.emit(body.event, body.payload);
    console.log(
      `[broadcast] ${body.event} -> ${io.engine.clientsCount} client(s): ${JSON.stringify(body.payload)}`,
    );
    sendJson(res, 200, { ok: true, clients: io.engine.clientsCount });
  } catch (error) {
    console.error("[broadcast] failed:", error);
    sendJson(res, 400, { ok: false, error: "Could not read broadcast body." });
  }
}

const httpServer = createServer();

const io = new Server(httpServer, {
  // DO NOT change the path, it is used by Caddy to forward the request to the correct port
  path: "/",
  cors: {
    origin: true,
    methods: ["GET", "POST"],
  },
  pingTimeout: 60000,
  pingInterval: 25000,
});

// Serve /health and /broadcast ahead of engine.io (see NOTE at the top).
const engine = io.engine;
const engineHandleRequest = engine.handleRequest.bind(engine);
engine.handleRequest = (req: IncomingMessage, res: ServerResponse): void => {
  const url = (req.url ?? "/").split("?")[0];

  if (req.method === "GET" && url === "/health") {
    sendJson(res, 200, { ok: true, clients: io.engine.clientsCount });
    return;
  }

  if (req.method === "POST" && url === "/broadcast") {
    void handleBroadcast(req, res);
    return;
  }

  engineHandleRequest(req, res);
};

io.on("connection", (socket) => {
  console.log(`[socket] connected: ${socket.id} (${io.engine.clientsCount} online)`);
  socket.emit("presence", { clients: io.engine.clientsCount });
  io.emit("presence", { clients: io.engine.clientsCount });

  socket.on("disconnect", (reason) => {
    console.log(`[socket] disconnected: ${socket.id} (${reason}) (${io.engine.clientsCount} online)`);
    io.emit("presence", { clients: io.engine.clientsCount });
  });

  socket.on("error", (error) => {
    console.error(`[socket] error (${socket.id}):`, error);
  });
});

httpServer.listen(PORT, () => {
  console.log(`booking-sync listening on http://127.0.0.1:${PORT} (socket.io path "/")`);
});

// Graceful shutdown
function shutdown(signal: string): void {
  console.log(`Received ${signal} signal, shutting down booking-sync...`);
  io.close(() => {
    console.log("booking-sync closed");
    process.exit(0);
  });
  // Safety net in case connections refuse to drain.
  setTimeout(() => process.exit(0), 3000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
