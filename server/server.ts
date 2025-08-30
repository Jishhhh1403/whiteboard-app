import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

interface Player {
  id: string;
  name: string;
  role: "artist" | "guesser";
  score: number;
}

let players: Player[] = [];
let currentWord = "";
let artistId: string | null = null;
let roundTimer: NodeJS.Timeout | null = null;
let drawingsCount = 0;
const roundDuration = 60; // seconds

const words = ["apple", "car", "house", "dog", "phone"];

function startRound() {
  if (players.length < 2) return;
  drawingsCount++;
  const artistIndex = drawingsCount % players.length;
  const artist = players[artistIndex];
  artistId = artist.id;
  currentWord = words[Math.floor(Math.random() * words.length)];

  io.emit("roundStarted", { artistId, duration: roundDuration });
  io.to(artistId).emit("wordAssigned", { word: currentWord });

  if (roundTimer) clearTimeout(roundTimer);
  roundTimer = setTimeout(() => {
    io.emit("roundEnded", { correctWord: currentWord });
    startRound();
  }, roundDuration * 1000);
}

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", ({ name }) => {
    const role: "artist" | "guesser" = players.length === 0 ? "artist" : "guesser";
    const newPlayer: Player = { id: socket.id, name, role, score: 0 };
    players.push(newPlayer);

    io.emit("playersUpdate", players);
    if (players.length >= 2 && !artistId) startRound();
  });

  socket.on("sendMessage", ({ message }) => {
    if (message.toLowerCase() === currentWord.toLowerCase()) {
      const player = players.find((p) => p.id === socket.id);
      if (player && socket.id !== artistId) {
        player.score += 10;
        io.emit("correctGuess", { playerId: socket.id, name: player.name });
        io.emit("playersUpdate", players);
        if (roundTimer) clearTimeout(roundTimer);
        io.emit("roundEnded", { correctWord: currentWord });
        startRound();
        return;
      }
    }
    io.emit("receiveMessage", { playerId: socket.id, message });
  });

  socket.on("draw", (data) => {
    if (socket.id === artistId) io.emit("draw", data);
  });

  socket.on("disconnect", () => {
    players = players.filter((p) => p.id !== socket.id);
    io.emit("playersUpdate", players);
    if (socket.id === artistId) {
      if (roundTimer) clearTimeout(roundTimer);
      io.emit("roundEnded", { correctWord: currentWord });
      startRound();
    }
  });
});

httpServer.listen(3001, () => console.log("Socket server running on port 3001"));
