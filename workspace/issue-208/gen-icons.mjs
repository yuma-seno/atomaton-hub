import fs from "node:fs";
import zlib from "node:zlib";

// CRC32 table for PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}
function writePngRGB(path, w, h, rgb) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // colorType 2 = RGB (opaque)
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace
  const stride = w * 3;
  const raw = Buffer.alloc(h * (stride + 1));
  for (let y = 0; y < h; y++) {
    raw[y * (stride + 1)] = 0; // filter: None
    rgb.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  const png = Buffer.concat([sig, chunk("IHDR", ihdr), chunk("IDAT", idat), chunk("IEND", Buffer.alloc(0))]);
  fs.writeFileSync(path, png);
}
function readPng(path) {
  const buf = fs.readFileSync(path);
  let off = 8, w, h, bitDepth, colorType;
  const idats = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    off += 12 + len;
    if (type === "IHDR") {
      w = data.readUInt32BE(0);
      h = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "IDAT") idats.push(data);
  }
  const raw = zlib.inflateSync(Buffer.concat(idats));
  const bpp = colorType === 2 ? 3 : colorType === 6 ? 4 : -1;
  if (bpp < 0) throw new Error(`Unsupported colorType ${colorType}`);
  const stride = w * bpp;
  const out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    const src = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = (x >= bpp && y > 0) ? out[(y - 1) * stride + x - bpp] : 0;
      let val = src[x];
      if (f === 1) val += a;
      else if (f === 2) val += b;
      else if (f === 3) val += (a + b) >> 1;
      else if (f === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        val += (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
      }
      out[y * stride + x] = val & 255;
    }
  }
  return { w, h, bitDepth, colorType, bpp, data: out };
}

const BG = [0x15, 0x19, 0x1f]; // #15191F
const FG = [0xf7, 0xf7, 0xf5]; // #F7F7F5
const SVG_CX = 45.75;
const SVG_CY = 48.0;
const SVG_R = 27.5;
const SVG_HALF_SW = 8.5;
const SVG_STEM_X = 73.25;
const SVG_STEM_Y1 = 12.0;
const SVG_STEM_Y2 = 84.0;
const SVG_R_IN = SVG_R - SVG_HALF_SW;   // 19
const SVG_R_OUT = SVG_R + SVG_HALF_SW;  // 36
const SVG_STEM_X1 = SVG_STEM_X - SVG_HALF_SW; // 64.75
const SVG_STEM_X2 = SVG_STEM_X + SVG_HALF_SW; // 81.75

function renderIcon(size, outPath, N = 32) {
  const scale = (0.45 * size) / 72;
  const cx = size / 2 + (SVG_CX - 48) * scale;
  const cy = size / 2 + (SVG_CY - 48) * scale;
  const rIn = SVG_R_IN * scale;
  const rOut = SVG_R_OUT * scale;
  const rIn2 = rIn * rIn;
  const rOut2 = rOut * rOut;
  const sx1 = size / 2 + (SVG_STEM_X1 - 48) * scale;
  const sx2 = size / 2 + (SVG_STEM_X2 - 48) * scale;
  const sy1 = size / 2 + (SVG_STEM_Y1 - 48) * scale;
  const sy2 = size / 2 + (SVG_STEM_Y2 - 48) * scale;

  const xMin = Math.max(0, Math.floor(Math.min(cx - rOut, sx1)) - 1);
  const xMax = Math.min(size - 1, Math.ceil(Math.max(cx + rOut, sx2)) + 1);
  const yMin = Math.max(0, Math.floor(Math.min(cy - rOut, sy1)) - 1);
  const yMax = Math.min(size - 1, Math.ceil(Math.max(cy + rOut, sy2)) + 1);

  const rgb = Buffer.alloc(size * size * 3);
  for (let i = 0; i < size * size; i++) {
    rgb[i * 3] = BG[0];
    rgb[i * 3 + 1] = BG[1];
    rgb[i * 3 + 2] = BG[2];
  }

  for (let y = yMin; y <= yMax; y++) {
    for (let x = xMin; x <= xMax; x++) {
      // Quick bounds check for pixel [x, x+1] x [y, y+1]
      const insideStem = x >= sx1 && x + 1 <= sx2 && y >= sy1 && y + 1 <= sy2;
      let cov;
      if (insideStem) {
        cov = 1;
      } else {
        // Check if pixel box intersects bounding box at all
        if (x + 1 <= Math.min(cx - rOut, sx1) || x >= Math.max(cx + rOut, sx2) ||
            y + 1 <= Math.min(cy - rOut, sy1) || y >= Math.max(cy + rOut, sy2)) {
          continue;
        }
        // Check if entire pixel is inside annulus
        const corners = [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]];
        const allInOuter = corners.every(([px, py]) => (px - cx) ** 2 + (py - cy) ** 2 <= rOut2);
        const allOutInner = corners.every(([px, py]) => {
          // Wait: closest point of pixel to (cx,cy) must be >= rIn
          return false;
        });
        const closestX = Math.max(x, Math.min(cx, x + 1));
        const closestY = Math.max(y, Math.min(cy, y + 1));
        const minDist2 = (closestX - cx) ** 2 + (closestY - cy) ** 2;
        if (allInOuter && minDist2 >= rIn2) {
          cov = 1;
        } else {
          let hit = 0;
          const inv = 1 / N;
          for (let j = 0; j < N; j++) {
            const py = y + (j + 0.5) * inv;
            const dy = py - cy;
            const dy2 = dy * dy;
            const inStemY = py >= sy1 && py <= sy2;
            for (let i = 0; i < N; i++) {
              const px = x + (i + 0.5) * inv;
              const dx = px - cx;
              const d2 = dx * dx + dy2;
              if ((d2 >= rIn2 && d2 <= rOut2) || (inStemY && px >= sx1 && px <= sx2)) {
                hit++;
              }
            }
          }
          cov = hit / (N * N);
        }
      }
      if (cov > 0) {
        const idx = (y * size + x) * 3;
        rgb[idx] = Math.round(BG[0] + cov * (FG[0] - BG[0]));
        rgb[idx + 1] = Math.round(BG[1] + cov * (FG[1] - BG[1]));
        rgb[idx + 2] = Math.round(BG[2] + cov * (FG[2] - BG[2]));
      }
    }
  }
  writePngRGB(outPath, size, size, rgb);
  return { size, scale, cx, cy, sx1, sx2, sy1, sy2, bboxX: [cx - rOut, sx2], bboxY: [sy1, sy2] };
}

function measurePng(path) {
  const { w, h, bitDepth, colorType, bpp, data } = readPng(path);
  const bgDistMax = Math.hypot(FG[0] - BG[0], FG[1] - BG[1], FG[2] - BG[2]);
  let minX = w, maxX = -1, minY = h, maxY = -1;
  let sumW = 0, sumWX = 0, sumWY = 0;
  let maxRadius = 0;
  let cornerDist = 0;
  const cx0 = w / 2, cy0 = h / 2;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * bpp;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      const d = Math.hypot(r - BG[0], g - BG[1], b - BG[2]);
      if (d > 0) {
        const wt = d / bgDistMax;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        // Pixel center is (x + 0.5, y + 0.5)
        sumW += wt;
        sumWX += wt * (x + 0.5);
        sumWY += wt * (y + 0.5);
        const rad = Math.hypot(x + 0.5 - cx0, y + 0.5 - cy0);
        if (rad > maxRadius) maxRadius = rad;
      }
    }
  }
  // Subpixel bounding box estimate from edge coverage (rows/cols with alpha)
  function colWeight(x) {
    let m = 0;
    for (let y = 0; y < h; y++) {
      const idx = (y * w + x) * bpp;
      const wt = Math.hypot(data[idx] - BG[0], data[idx + 1] - BG[1], data[idx + 2] - BG[2]) / bgDistMax;
      if (wt > m) m = wt;
    }
    return m;
  }
  function rowWeight(y) {
    let m = 0;
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * bpp;
      const wt = Math.hypot(data[idx] - BG[0], data[idx + 1] - BG[1], data[idx + 2] - BG[2]) / bgDistMax;
      if (wt > m) m = wt;
    }
    return m;
  }
  const stemRightAlpha = [];
  if (w === 512) {
    for (const y of [159, 200, 240, 256, 300]) {
      const idx = (y * w + maxX) * bpp;
      const wt = Math.hypot(data[idx] - BG[0], data[idx + 1] - BG[1], data[idx + 2] - BG[2]) / bgDistMax;
      stemRightAlpha.push({ y, x: maxX, rgb: [data[idx], data[idx + 1], data[idx + 2]], alpha: Number(wt.toFixed(4)) });
    }
  }
  const rightEdge = maxX + colWeight(maxX);
  const topEdge = minY + 1 - rowWeight(minY);
  const bottomEdge = maxY + rowWeight(maxY);
  const centroidX = sumWX / sumW;
  const centroidY = sumWY / sumW;
  const bg = [data[0], data[1], data[2]];
  // FG sample inside stem
  const fgIdx = (Math.floor(h / 2) * w + Math.floor(maxX - 4)) * bpp;
  const fg = [data[fgIdx], data[fgIdx + 1], data[fgIdx + 2]];

  return {
    path,
    size: `${w}x${h}`,
    bitDepth,
    colorType,
    bg,
    fg,
    pixelBBox: { x: [minX, maxX + 1], y: [minY, maxY + 1] },
    edgeEst: {
      top: Number(topEdge.toFixed(2)),
      bottom: Number(bottomEdge.toFixed(2)),
      right: Number(rightEdge.toFixed(2)),
      rightMaxAlpha: Number(colWeight(maxX).toFixed(4)),
    },
    centroid: {
      x: Number(centroidX.toFixed(3)),
      y: Number(centroidY.toFixed(3)),
      dx: Number((centroidX - cx0).toFixed(3)),
      dy: Number((centroidY - cy0).toFixed(3)),
      dxPct: Number((((centroidX - cx0) / w) * 100).toFixed(2)),
    },
    maxPixelRadiusPct: Number(((maxRadius / w) * 100).toFixed(2)),
    stemRightAlpha,
  };
}

const specs = [
  { size: 180, name: "apple-touch-icon.png" },
  { size: 192, name: "icon-192.png" },
  { size: 512, name: "icon-512.png" },
];

console.log("=== BEFORE ===");
for (const s of specs) {
  console.log(JSON.stringify(measurePng(`/tmp/atomaton-workspace/icons-before/${s.name}`)));
}

console.log("=== GENERATE (C: cx=45.75, stemX=73.25, 32x32 union supersampling) ===");
for (const s of specs) {
  const info = renderIcon(s.size, `public/${s.name}`, 32);
  console.log(s.name, JSON.stringify({
    scale: info.scale,
    cx: Number(info.cx.toFixed(2)),
    sx1: Number(info.sx1.toFixed(2)),
    sx2: Number(info.sx2.toFixed(2)),
    sy1: Number(info.sy1.toFixed(2)),
    sy2: Number(info.sy2.toFixed(2)),
    bboxX: info.bboxX.map(v => Number(v.toFixed(2))),
    bboxY: info.bboxY.map(v => Number(v.toFixed(2))),
    bboxCenterX: Number(((info.bboxX[0] + info.bboxX[1]) / 2).toFixed(2)),
    bboxDx: Number((((info.bboxX[0] + info.bboxX[1]) / 2) - s.size / 2).toFixed(2)),
    maskableCornerRadiusPct: Number(((Math.hypot(info.sx2 - s.size / 2, info.sy2 - s.size / 2) / s.size) * 100).toFixed(2)),
  }));
}

console.log("=== AFTER ===");
for (const s of specs) {
  console.log(JSON.stringify(measurePng(`public/${s.name}`)));
}
