import { io } from "socket.io-client";
const SOCKET_URL = "https://edupoly-website-backend.vercel.app";
export const socket = io(SOCKET_URL, {
  autoConnect: false,
  transports: ["websocket"]
});
export function connectSocketIfAdmin() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  if (!token || user.role !== "admin") return;
  socket.auth = { token };
  if (!socket.connected) {
    console.log("Connecting admin socket...");
    socket.connect();
    socket.on("connect", () => {
      console.log("Admin socket connected:", socket.id);
      socket.emit("joinAdmins");
    });
    socket.on("connect_error", (err) => {
      console.error("Socket connect error:", err.message);
    });
  }
}