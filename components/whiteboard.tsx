"use client";

import { useEffect, useRef, useState } from "react";
import { Socket } from "socket.io-client";

interface Props {
  socket: Socket;
  isArtist: boolean;
}

export default function Whiteboard({ socket, isArtist }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(2, 2);
    ctx.lineCap = "round";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctxRef.current = ctx;

    socket.on("draw", ({ x0, y0, x1, y1 }) => {
      if (!ctxRef.current) return;
      ctxRef.current.beginPath();
      ctxRef.current.moveTo(x0, y0);
      ctxRef.current.lineTo(x1, y1);
      ctxRef.current.stroke();
    });
  }, [socket]);

  const startDrawing = (e: React.MouseEvent) => {
    if (!isArtist) return;
    setDrawing(true);
  };

  const finishDrawing = () => {
    setDrawing(false);
  };

  const draw = (e: React.MouseEvent) => {
    if (!drawing || !ctxRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctxRef.current.lineTo(x, y);
    ctxRef.current.stroke();
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(x, y);

    socket.emit("draw", { x0: x, y0: y, x1: x, y1: y });
  };

  return (
    <canvas
      ref={canvasRef}
      className="flex-1 border"
      onMouseDown={startDrawing}
      onMouseUp={finishDrawing}
      onMouseMove={draw}
    />
  );
}

