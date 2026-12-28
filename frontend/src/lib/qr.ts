import { useSyncExternalStore } from "react";
import QRCode from "qrcode";
import { locale } from "@/data/menu";

const canvasWidth = 960;
const canvasHeight = 1200;
const subscribeToOrigin = () => () => {};
const getServerMenuUrl = () => "";

function roundedRectPath(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load generated QR code"));
    image.src = source;
  });
}

export function getCurrentMenuUrl(): string {
  return new URL(locale.common.menuPath, window.location.origin).toString();
}

export function useCurrentMenuUrl(): string {
  return useSyncExternalStore(subscribeToOrigin, getCurrentMenuUrl, getServerMenuUrl);
}

export async function createQrImageFile(dataUrl: string, fileName: string): Promise<File> {
  const response = await fetch(dataUrl);
  const image = await response.blob();
  return new File([image], fileName, { type: "image/png" });
}

export async function downloadQrImage(dataUrl: string, fileName: string): Promise<void> {
  const file = await createQrImageFile(dataUrl, fileName);
  const objectUrl = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

export async function createBrandedQrImage(url: string): Promise<string> {
  const qrDataUrl = await QRCode.toDataURL(url, {
    width: 720,
    margin: 2,
    errorCorrectionLevel: "H",
    color: { dark: "#200A05", light: "#FFF5DF" },
  });
  const qrImage = await loadImage(qrDataUrl);
  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create QR image canvas");

  roundedRectPath(context, 0, 0, canvasWidth, canvasHeight, 64);
  const background = context.createLinearGradient(0, 0, canvasWidth, canvasHeight);
  background.addColorStop(0, "#552311");
  background.addColorStop(0.52, "#321008");
  background.addColorStop(1, "#200A05");
  context.fillStyle = background;
  context.fill();

  context.save();
  roundedRectPath(context, 0, 0, canvasWidth, canvasHeight, 64);
  context.clip();
  const glow = context.createRadialGradient(170, 140, 10, 170, 140, 650);
  glow.addColorStop(0, "rgba(245,197,66,0.32)");
  glow.addColorStop(1, "rgba(245,197,66,0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, canvasWidth, canvasHeight);
  const reflection = context.createLinearGradient(0, 0, canvasWidth, 520);
  reflection.addColorStop(0, "rgba(255,255,255,0.15)");
  reflection.addColorStop(0.55, "rgba(255,255,255,0.025)");
  reflection.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = reflection;
  context.fillRect(0, 0, canvasWidth, 520);
  context.restore();

  roundedRectPath(context, 25, 25, canvasWidth - 50, canvasHeight - 50, 48);
  context.strokeStyle = "rgba(255,255,255,0.24)";
  context.lineWidth = 3;
  context.stroke();
  roundedRectPath(context, 38, 38, canvasWidth - 76, canvasHeight - 76, 40);
  context.strokeStyle = "rgba(245,197,66,0.3)";
  context.lineWidth = 1.5;
  context.stroke();

  const markSize = 76;
  const markX = (canvasWidth - markSize) / 2;
  const markY = 62;
  roundedRectPath(context, markX, markY, markSize, markSize, 20);
  const markGradient = context.createLinearGradient(markX, markY, markX + markSize, markY + markSize);
  markGradient.addColorStop(0, "#FFE8A3");
  markGradient.addColorStop(1, "#F5C542");
  context.fillStyle = markGradient;
  context.fill();

  context.save();
  context.strokeStyle = "#200A05";
  context.lineWidth = 4;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(canvasWidth / 2 - 9, markY + 19);
  context.lineTo(canvasWidth / 2 - 9, markY + 39);
  context.moveTo(canvasWidth / 2 - 17, markY + 19);
  context.lineTo(canvasWidth / 2 - 17, markY + 31);
  context.moveTo(canvasWidth / 2 - 1, markY + 19);
  context.lineTo(canvasWidth / 2 - 1, markY + 31);
  context.moveTo(canvasWidth / 2 - 17, markY + 31);
  context.lineTo(canvasWidth / 2 - 1, markY + 31);
  context.moveTo(canvasWidth / 2 - 9, markY + 39);
  context.lineTo(canvasWidth / 2 - 9, markY + 54);
  context.moveTo(canvasWidth / 2 + 15, markY + 19);
  context.lineTo(canvasWidth / 2 + 15, markY + 54);
  context.stroke();
  context.restore();

  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.fillStyle = "#FFF5DF";
  context.font = '700 52px "Wix Madefor Display", "Trebuchet MS", sans-serif';
  context.fillText(locale.brand.wordmark, canvasWidth / 2, 190);
  context.fillStyle = "#FFE8A3";
  context.font = '500 25px "Radio Canada Big", "Trebuchet MS", sans-serif';
  context.fillText(locale.brand.tagline, canvasWidth / 2, 230);

  const tileSize = 650;
  const tileX = (canvasWidth - tileSize) / 2;
  const tileY = 278;
  roundedRectPath(context, tileX, tileY, tileSize, tileSize, 36);
  context.fillStyle = "#FFF5DF";
  context.fill();
  context.strokeStyle = "rgba(255,255,255,0.8)";
  context.lineWidth = 3;
  context.stroke();
  context.drawImage(qrImage, tileX + 30, tileY + 30, tileSize - 60, tileSize - 60);

  context.fillStyle = "#FFF5DF";
  context.font = '700 27px "Wix Madefor Display", "Trebuchet MS", sans-serif';
  context.fillText(locale.qr.scanPrompt, canvasWidth / 2, 1000);
  context.fillStyle = "rgba(255,232,163,0.92)";
  context.font = '500 22px "Radio Canada Big", "Trebuchet MS", sans-serif';
  context.fillText(new URL(url).host, canvasWidth / 2, 1045);
  context.fillStyle = "rgba(255,255,255,0.24)";
  context.fillRect(275, 1085, 410, 2);

  return canvas.toDataURL("image/png");
}
