// src/generateImage.js
import { buildTraits } from "./utils/traits.js";

/**
 * Generate NFT Image with permanent background + neon traits panel
 */
export default async function generateNFTImage({ name, prediction, account }) {
  const width = 800;
  const height = 1000;

  // Create canvas
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // === BACKGROUND ===
  const bg = await loadImage("/nft-bg.png"); // 👈 permanent background
  ctx.drawImage(bg, 0, 0, width, height);

  // === Overlay for depth ===
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "rgba(0,0,0,0.3)");
  gradient.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // === TRAITS GENERATION ===
  const traits = buildTraits({ name, prediction, account });

  // === USER NAME ===
  ctx.font = "bold 54px Orbitron, sans-serif";
  ctx.fillStyle = "#5FFBF1";
  ctx.shadowColor = "#00E5FF";
  ctx.shadowBlur = 25;
  ctx.textAlign = "center";
  ctx.fillText(name || "Unnamed", width / 2, 120);

  // === PREDICTION DATE ===
  ctx.font = "bold 32px Orbitron, sans-serif";
  ctx.fillStyle = "#FF2EC7";
  ctx.shadowColor = "#FF66FF";
  ctx.shadowBlur = 15;
  ctx.fillText(`Predicted Date: ${prediction || "Unknown"}`, width / 2, 180);

  // === NEON TRAITS PANEL (centered) ===
  const panelW = width - 200;
  const panelH = 280;
  const panelX = (width - panelW) / 2;
  const panelY = (height - panelH) / 2;

  // Panel background with neon border
  ctx.fillStyle = "rgba(20,20,40,0.65)";
  ctx.strokeStyle = "#7B3FB3";
  ctx.lineWidth = 4;
  ctx.shadowColor = "#A855F7";
  ctx.shadowBlur = 25;
  roundRect(ctx, panelX, panelY, panelW, panelH, 20, true, true);

  // Reset shadow for inside text
  ctx.shadowBlur = 0;
  ctx.font = "24px Orbitron, sans-serif";
  ctx.textAlign = "left";

  const lineHeight = 38;
  const startX = panelX + 40;
  let y = panelY + 60;

  const traitList = [
    ["Rarity", traits.rarity],
    ["Confidence", traits.confidence + "%"],
    ["Element", traits.element],
    ["Constellation", traits.constellation],
    ["Epoch", traits.epoch],
    ["Energy", traits.energy],
  ];

  traitList.forEach(([label, value]) => {
    ctx.fillStyle = "#5FFBF1";
    ctx.fillText(label + ":", startX, y);
    ctx.fillStyle = "#FF66FF";
    ctx.fillText(value, startX + 230, y);
    y += lineHeight;
  });

  // === QUOTE (below panel) ===
  ctx.font = "italic 26px Orbitron, sans-serif";
  ctx.fillStyle = "#DFFF57";
  ctx.textAlign = "center";
  ctx.shadowColor = "#C4FF00";
  ctx.shadowBlur = 20;
  ctx.fillText(traits.quote, width / 2, panelY + panelH + 60);

  // Export
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/png")
  );

  return { blob, traits };
}

/** Load image helper */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Draw rounded rectangle */
function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
  if (typeof stroke === "undefined") stroke = true;
  if (typeof radius === "undefined") radius = 5;
  if (typeof radius === "number") {
    radius = { tl: radius, tr: radius, br: radius, bl: radius };
  } else {
    const defaultRadius = { tl: 0, tr: 0, br: 0, bl: 0 };
    for (const side in defaultRadius) {
      radius[side] = radius[side] || defaultRadius[side];
    }
  }
  ctx.beginPath();
  ctx.moveTo(x + radius.tl, y);
  ctx.lineTo(x + width - radius.tr, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius.tr);
  ctx.lineTo(x + width, y + height - radius.br);
  ctx.quadraticCurveTo(
    x + width,
    y + height,
    x + width - radius.br,
    y + height
  );
  ctx.lineTo(x + radius.bl, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius.bl);
  ctx.lineTo(x, y + radius.tl);
  ctx.quadraticCurveTo(x, y, x + radius.tl, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}