"use client";

import { io, type Socket } from "socket.io-client";

/**
 * HomeCarey live-booking socket — single app-lifetime connection to the
 * booking-sync mini-service (port 3003) through the Caddy gateway.
 *
 * NEVER put the port in the URL — the gateway relies on the
 * `XTransformPort` query parameter, and the path must stay "/".
 * The singleton is created lazily from client effects only (never SSR).
 */
let socket: Socket | null = null;

export function getBookingSocket(): Socket {
  if (!socket) {
    socket = io("/?XTransformPort=3003", {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionDelay: 1000,
      timeout: 10000,
    });
  }
  return socket;
}
