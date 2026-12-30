export type RgbaImage = {
  width: number;
  height: number;
  data: Uint8ClampedArray | Uint8Array;
};

type Bytes = Uint8Array<ArrayBuffer>;

function whiteBacked(data: ArrayLike<number>, i: number): [number, number, number] {
  const a = data[i + 3] / 255;
  const inv = 255 * (1 - a);
  return [
    Math.round(data[i] * a + inv),
    Math.round(data[i + 1] * a + inv),
    Math.round(data[i + 2] * a + inv),
  ];
}

export function encodeBmp(image: RgbaImage): Bytes {
  const { width, height, data } = image;
  const rowSize = (width * 3 + 3) & ~3;
  const pixelBytes = rowSize * height;
  const out = new Uint8Array(54 + pixelBytes);
  const view = new DataView(out.buffer);
  out[0] = 0x42;
  out[1] = 0x4d;
  view.setUint32(2, out.length, true);
  view.setUint32(10, 54, true);
  view.setUint32(14, 40, true);
  view.setInt32(18, width, true);
  view.setInt32(22, height, true);
  view.setUint16(26, 1, true);
  view.setUint16(28, 24, true);
  view.setUint32(34, pixelBytes, true);
  view.setInt32(38, 2835, true);
  view.setInt32(42, 2835, true);

  for (let y = 0; y < height; y++) {
    const srcRow = (height - 1 - y) * width * 4;
    let dst = 54 + y * rowSize;
    for (let x = 0; x < width; x++) {
      const i = srcRow + x * 4;
      const [r, g, b] = whiteBacked(data, i);
      out[dst++] = b;
      out[dst++] = g;
      out[dst++] = r;
    }
  }
  return out;
}

export function encodeTiff(image: RgbaImage): Bytes {
  const { width, height, data } = image;
  const pixelBytes = width * height * 3;
  const entryCount = 13;
  const ifdOffset = 8;
  const ifdSize = 2 + entryCount * 12 + 4;
  const bitsOffset = ifdOffset + ifdSize;
  const xResOffset = bitsOffset + 6;
  const yResOffset = xResOffset + 8;
  const stripOffset = yResOffset + 8;
  const out = new Uint8Array(stripOffset + pixelBytes);
  const view = new DataView(out.buffer);

  out[0] = 0x49;
  out[1] = 0x49;
  view.setUint16(2, 42, true);
  view.setUint32(4, ifdOffset, true);

  let p = ifdOffset;
  view.setUint16(p, entryCount, true);
  p += 2;
  const entry = (tag: number, type: number, count: number, value: number) => {
    view.setUint16(p, tag, true);
    view.setUint16(p + 2, type, true);
    view.setUint32(p + 4, count, true);
    if (type === 3 && count === 1) view.setUint16(p + 8, value, true);
    else view.setUint32(p + 8, value, true);
    p += 12;
  };

  // SHORT = 3, LONG = 4, RATIONAL = 5
  entry(256, 4, 1, width);
  entry(257, 4, 1, height);
  entry(258, 3, 3, bitsOffset);
  entry(259, 3, 1, 1);
  entry(262, 3, 1, 2);
  entry(273, 4, 1, stripOffset);
  entry(277, 3, 1, 3);
  entry(278, 4, 1, height);
  entry(279, 4, 1, pixelBytes);
  entry(282, 5, 1, xResOffset);
  entry(283, 5, 1, yResOffset);
  entry(284, 3, 1, 1);
  entry(296, 3, 1, 2);
  view.setUint32(p, 0, true);

  view.setUint16(bitsOffset, 8, true);
  view.setUint16(bitsOffset + 2, 8, true);
  view.setUint16(bitsOffset + 4, 8, true);
  view.setUint32(xResOffset, 72, true);
  view.setUint32(xResOffset + 4, 1, true);
  view.setUint32(yResOffset, 72, true);
  view.setUint32(yResOffset + 4, 1, true);

  let o = stripOffset;
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = whiteBacked(data, i);
    out[o++] = r;
    out[o++] = g;
    out[o++] = b;
  }
  return out;
}

export function wrapPngAsIco(png: Bytes | Uint8Array, width: number, height: number): Bytes {
  const out = new Uint8Array(22 + png.length);
  const view = new DataView(out.buffer);
  view.setUint16(2, 1, true);
  view.setUint16(4, 1, true);
  out[6] = width >= 256 ? 0 : width;
  out[7] = height >= 256 ? 0 : height;
  view.setUint16(10, 1, true);
  view.setUint16(12, 32, true);
  view.setUint32(14, png.length, true);
  view.setUint32(18, 22, true);
  out.set(png, 22);
  return out;
}

type ColorEntry = { r: number; g: number; b: number; count: number };
type ColorBox = { entries: ColorEntry[]; count: number };

function channelValue(e: ColorEntry, c: number): number {
  return c === 0 ? e.r : c === 1 ? e.g : e.b;
}

function boxRange(entries: ColorEntry[], c: number): number {
  let mn = 255;
  let mx = 0;
  for (const e of entries) {
    const v = channelValue(e, c);
    if (v < mn) mn = v;
    if (v > mx) mx = v;
  }
  return mx - mn;
}

function buildPalette(entries: ColorEntry[], maxColors: number): ColorEntry[] {
  if (entries.length === 0) return [{ r: 0, g: 0, b: 0, count: 1 }];
  let boxes: ColorBox[] = [
    { entries, count: entries.reduce((s, e) => s + e.count, 0) },
  ];
  while (boxes.length < maxColors) {
    let best = -1;
    let bestScore = 0;
    for (let i = 0; i < boxes.length; i++) {
      const box = boxes[i];
      if (box.entries.length < 2) continue;
      const range = Math.max(
        boxRange(box.entries, 0),
        boxRange(box.entries, 1),
        boxRange(box.entries, 2),
      );
      const score = box.count * range;
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    }
    if (best < 0) break;
    const box = boxes[best];
    const ranges = [0, 1, 2].map((c) => boxRange(box.entries, c));
    const channel = ranges.indexOf(Math.max(...ranges));
    const sorted = box.entries
      .slice()
      .sort((a, b) => channelValue(a, channel) - channelValue(b, channel));
    const half = box.count / 2;
    let acc = 0;
    let cut = 1;
    for (let i = 0; i < sorted.length - 1; i++) {
      acc += sorted[i].count;
      cut = i + 1;
      if (acc >= half) break;
    }
    const left = sorted.slice(0, cut);
    const right = sorted.slice(cut);
    const makeBox = (items: ColorEntry[]): ColorBox => ({
      entries: items,
      count: items.reduce((s, e) => s + e.count, 0),
    });
    boxes.splice(best, 1, makeBox(left), makeBox(right));
  }
  return boxes.map((box) => {
    let r = 0;
    let g = 0;
    let b = 0;
    for (const e of box.entries) {
      r += e.r * e.count;
      g += e.g * e.count;
      b += e.b * e.count;
    }
    return {
      r: Math.round(r / box.count),
      g: Math.round(g / box.count),
      b: Math.round(b / box.count),
      count: box.count,
    };
  });
}

function lzwEncode(indices: Uint8Array, minCodeSize: number): number[] {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;
  let dict = new Map<number, number>();
  const out: number[] = [];
  let bitBuf = 0;
  let bitCount = 0;

  const emit = (code: number) => {
    bitBuf |= code << bitCount;
    bitCount += codeSize;
    while (bitCount >= 8) {
      out.push(bitBuf & 0xff);
      bitBuf >>>= 8;
      bitCount -= 8;
    }
    if (nextCode > (1 << codeSize) - 1 && codeSize < 12) codeSize++;
  };

  emit(clearCode);
  if (indices.length > 0) {
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = (prefix << 8) | k;
      const found = dict.get(key);
      if (found !== undefined) {
        prefix = found;
        continue;
      }
      emit(prefix);
      if (nextCode < 4096) {
        dict.set(key, nextCode++);
      } else {
        emit(clearCode);
        dict = new Map();
        nextCode = eoiCode + 1;
        codeSize = minCodeSize + 1;
      }
      prefix = k;
    }
    emit(prefix);
  }
  emit(eoiCode);
  if (bitCount > 0) out.push(bitBuf & 0xff);
  return out;
}

export function encodeGif(image: RgbaImage): Bytes {
  const { width, height, data } = image;
  const counts = new Uint32Array(32768);
  const sumR = new Float64Array(32768);
  const sumG = new Float64Array(32768);
  const sumB = new Float64Array(32768);
  let hasTransparency = false;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) {
      hasTransparency = true;
      continue;
    }
    const key = ((data[i] >> 3) << 10) | ((data[i + 1] >> 3) << 5) | (data[i + 2] >> 3);
    counts[key]++;
    sumR[key] += data[i];
    sumG[key] += data[i + 1];
    sumB[key] += data[i + 2];
  }

  const entries: ColorEntry[] = [];
  for (let key = 0; key < 32768; key++) {
    const count = counts[key];
    if (count) {
      entries.push({
        r: sumR[key] / count,
        g: sumG[key] / count,
        b: sumB[key] / count,
        count,
      });
    }
  }

  const maxColors = hasTransparency ? 255 : 256;
  const palette = buildPalette(entries, maxColors);
  const transparentIndex = hasTransparency ? palette.length : -1;
  const totalColors = palette.length + (hasTransparency ? 1 : 0);
  let tableBits = 2;
  while (1 << tableBits < totalColors) tableBits++;
  const tableSize = 1 << tableBits;

  const nearestCache = new Int16Array(32768).fill(-1);
  const nearest = (r: number, g: number, b: number): number => {
    const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    const cached = nearestCache[key];
    if (cached >= 0) return cached;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < palette.length; i++) {
      const pr = palette[i].r - r;
      const pg = palette[i].g - g;
      const pb = palette[i].b - b;
      const dist = pr * pr + pg * pg + pb * pb;
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    nearestCache[key] = best;
    return best;
  };

  const indices = new Uint8Array(width * height);
  for (let p = 0, i = 0; p < indices.length; p++, i += 4) {
    indices[p] = data[i + 3] < 128 ? transparentIndex : nearest(data[i], data[i + 1], data[i + 2]);
  }

  const minCodeSize = Math.max(2, tableBits);
  const lzw = lzwEncode(indices, minCodeSize);

  const headerAndTable = 6 + 7 + tableSize * 3;
  const gce = 8;
  const imageDescriptor = 10;
  const lzwMinByte = 1;
  const subBlockOverhead = Math.ceil(lzw.length / 255) * 1 + 1;
  const out = new Uint8Array(headerAndTable + gce + imageDescriptor + lzwMinByte + lzw.length + subBlockOverhead + 1);
  const view = new DataView(out.buffer);
  let o = 0;

  const writeAscii = (s: string) => {
    for (let i = 0; i < s.length; i++) out[o++] = s.charCodeAt(i);
  };

  writeAscii("GIF89a");
  view.setUint16(o, width, true);
  view.setUint16(o + 2, height, true);
  out[o + 4] = 0x80 | 0x70 | (tableBits - 1);
  out[o + 5] = 0;
  out[o + 6] = 0;
  o += 7;
  for (let i = 0; i < tableSize; i++) {
    const c = i < palette.length ? palette[i] : { r: 0, g: 0, b: 0 };
    out[o++] = c.r;
    out[o++] = c.g;
    out[o++] = c.b;
  }

  out[o++] = 0x21;
  out[o++] = 0xf9;
  out[o++] = 0x04;
  out[o++] = hasTransparency ? 0x01 : 0x00;
  view.setUint16(o, 0, true);
  o += 2;
  out[o++] = transparentIndex >= 0 ? transparentIndex : 0;
  out[o++] = 0x00;

  out[o++] = 0x2c;
  view.setUint16(o, 0, true);
  view.setUint16(o + 2, 0, true);
  view.setUint16(o + 4, width, true);
  view.setUint16(o + 6, height, true);
  out[o + 8] = 0;
  o += 9;

  out[o++] = minCodeSize;
  for (let i = 0; i < lzw.length; i += 255) {
    const chunk = lzw.slice(i, i + 255);
    out[o++] = chunk.length;
    for (const b of chunk) out[o++] = b;
  }
  out[o++] = 0x00;
  out[o++] = 0x3b;
  return out;
}
