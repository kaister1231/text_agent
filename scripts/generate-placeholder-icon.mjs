import fs from "node:fs";
import zlib from "node:zlib";

const path = new URL("../src-tauri/icons/icon.png", import.meta.url);
const size = 256;
const rowLength = size * 4 + 1;
const pixels = Buffer.alloc(rowLength * size);

for (let y = 0; y < size; y += 1) {
  const row = y * rowLength;
  pixels[row] = 0;

  for (let x = 0; x < size; x += 1) {
    const i = row + 1 + x * 4;
    const inPanel = x >= 44 && x <= 212 && y >= 52 && y <= 204;
    const inLeftRail = x >= 44 && x <= 72 && y >= 52 && y <= 204;
    const textYs = [88, 116, 144, 172];
    const inTextLine =
      x >= 92 && x <= 188 && textYs.some((lineY) => Math.abs(y - lineY) <= 4);
    const border =
      (x >= 42 && x <= 214 && (Math.abs(y - 50) <= 2 || Math.abs(y - 206) <= 2)) ||
      (y >= 50 && y <= 206 && (Math.abs(x - 42) <= 2 || Math.abs(x - 214) <= 2));
    const accent = (x - 190) ** 2 + (y - 68) ** 2 < 16 ** 2;
    let color = [28, 31, 37];

    if (border) color = [95, 114, 142];
    else if (inLeftRail) color = [55, 66, 84];
    else if (inTextLine) color = [219, 228, 240];
    else if (inPanel) color = [38, 44, 55];
    else if (accent) color = [116, 168, 255];

    pixels[i] = color[0];
    pixels[i + 1] = color[1];
    pixels[i + 2] = color[2];
    pixels[i + 3] = 255;
  }
}

function crc32(buffer) {
  let crc = ~0;

  for (const byte of buffer) {
    crc ^= byte;

    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
    }
  }

  return ~crc >>> 0;
}

function pngChunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);

  length.writeUInt32BE(data.length);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));

  return Buffer.concat([length, typeBuffer, data, crc]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(size, 0);
ihdr.writeUInt32BE(size, 4);
ihdr[8] = 8;
ihdr[9] = 6;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  pngChunk("IHDR", ihdr),
  pngChunk("IDAT", zlib.deflateSync(pixels)),
  pngChunk("IEND", Buffer.alloc(0)),
]);

fs.writeFileSync(path, png);
console.log(`Generated ${path.pathname}`);
