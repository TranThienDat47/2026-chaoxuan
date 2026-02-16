import { io, Socket } from 'socket.io-client';

// Initialize socket connection to backend
// Backend runs on port 5000 (or 5001 if configured differently), need to double check
// Based on previous steps, backend is on 5000.
const SOCKET_URL = 'http://localhost:5000';

export const socket: Socket = io(SOCKET_URL, {
  transports: ['websocket'],
  autoConnect: true,
});
