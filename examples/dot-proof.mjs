import { createHash } from 'node:crypto';
import { Image } from '../lib/index.js';

function lines(image) {
  const rows = [];
  for (let row = 0; row < image.height; row++) {
    const cells = [];
    for (let column = 0; column < image.width; column++) {
      cells.push(String(image.getValue(column, row, 0)));
    }
    rows.push(cells.join(' '));
  }
  return rows;
}

const smallW = 6;
const smallH = 5;
const smallData = new Uint8Array(smallW * smallH);
for (let i = 0; i < smallData.length; i++) smallData[i] = (i * 29 + 7) & 255;
const proof = new Image(smallW, smallH, { colorModel: 'GREY', data: smallData });
for (const line of lines(proof.layDot())) console.log(line);

const bigW = 64;
const bigH = 48;
const bigData = new Uint8Array(bigW * bigH);
for (let i = 0; i < bigData.length; i++) bigData[i] = (i * 13 + 5) & 255;
const plate = new Image(bigW, bigH, { colorModel: 'GREY', data: bigData });
const laid = plate.layDot();
const view = laid.getRawImage().data;
const raw = Buffer.from(view.buffer, view.byteOffset, view.byteLength);
const digest = createHash('sha256').update(raw).digest('hex');
console.log('press', digest);
