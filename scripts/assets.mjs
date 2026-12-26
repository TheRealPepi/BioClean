// Run after photos.py. Source rectangles isolate individual listings from supplier sheets.
import sharp from 'sharp'
import { readdirSync } from 'node:fs'
const src = (id) => '.catalog-cache/' + id + '.png'
async function save(id, photo) {
  await photo
    .flatten({ background: 'white' })
    .resize({ width: 700, height: 700, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile('public/images/products/' + id + '.webp')
}
for (const f of readdirSync('.catalog-cache')) {
  if (!f.endsWith('.png')) continue
  const [p, i] = f.split('.')[0].split('-').map(Number)
  if (
    [24, 25, 26, 42, 68, 71, 72, 75, 77, 78, 81, 84, 86, 87].includes(p) ||
    (p === 79 && i < 3) ||
    (p === 29 && i === 1) ||
    [
      '70-4',
      '73-2',
      '74-2',
      '74-4',
      '82-1',
      '82-2',
      '83-1',
      '66-3',
      '67-2',
      '55-3',
      '76-2',
      '76-3',
    ].includes(p + '-' + i)
  )
    continue
  await save(p + '-' + i, sharp(src(p + '-' + i)))
}
async function split(id, boxes, scale = false) {
  const { width, height } = await sharp(src(id)).metadata()
  for (const [i, [x, y, w, h]] of boxes.entries()) {
    const [left, top, cw, ch] = scale
      ? [(x * width) / 400, (y * height) / 260, (w * width) / 400, (h * height) / 260].map(Math.floor)
      : [x, y, w, h]
    await save(id + '-' + (i + 1), sharp(src(id)).extract({ left, top, width: cw, height: ch }))
  }
}
// Sin la leyenda en inglés que aparece debajo del dispensador ES4.
await save('29-1', sharp(src('29-1')).extract({ left: 0, top: 0, width: 234, height: 208 }))
await split('24-1', [
  [50, 286, 120, 159],
  [318, 285, 115, 155],
  [514, 294, 108, 140],
  [60, 580, 95, 140],
  [305, 583, 125, 136],
])
await split(
  '25-1',
  [158, 300, 480, 612].flatMap((y) => [
    [295, y, 112, 125],
    [480, y, 110, 125],
  ]),
)
await split(
  '26-1',
  [80, 225, 393, 546, 681].flatMap((y) => [
    [244, y, 129, y === 681 ? 118 : 130],
    ...(y === 681 ? [] : [[434, y, 122, 130]]),
  ]),
)
await split('42-1', [
  [15, 24, 145, 130],
  [10, 180, 151, 130],
  [10, 330, 150, 127],
  [358, 25, 160, 130],
  [358, 273, 152, 137],
  [605, 20, 160, 138],
  [605, 280, 154, 135],
])
await split('42-2', [
  [20, 48, 205, 105],
  [370, 50, 228, 105],
])
await split('42-3', [[0, 0, 290, 151]])
await split('42-4', [[0, 0, 261, 144]])
const sheets = {
  '68-1': [
    [49, 36, 60, 110],
    [110, 36, 50, 110],
    [164, 36, 61, 110],
    [228, 36, 55, 110],
    [285, 36, 50, 110],
    [338, 36, 58, 110],
  ],
  '70-4': [[188, 54, 62, 103]],
  '71-1': [
    [210, 36, 67, 84],
    [30, 21, 86, 98],
    [130, 43, 60, 77],
    [310, 44, 63, 76],
  ],
  '72-1': [
    [21, 26, 99, 78],
    [155, 30, 92, 73],
    [155, 135, 120, 56],
    [22, 128, 120, 67],
  ],
  '73-2': [[210, 54, 159, 85]],
  '74-2': [
    [124, 12, 66, 126],
    [258, 62, 86, 74],
  ],
  '75-1': [[235, 42, 160, 74]],
  '77-1': [
    [44, 13, 73, 153],
    [131, 73, 64, 92],
    [203, 10, 54, 155],
    [267, 10, 51, 155],
    [335, 9, 58, 156],
  ],
  '78-1': [
    [65, 21, 100, 110],
    [256, 31, 81, 95],
    [309, 31, 87, 101],
  ],
  '81-1': [[95, 8, 151, 139]],
  '82-1': [
    [77, 39, 39, 113],
    [147, 64, 38, 88],
    [219, 91, 30, 62],
    [285, 66, 36, 87],
    [344, 92, 32, 62],
  ],
  '82-2': [[132, 64, 197, 91]],
  '83-1': [[238, 15, 129, 232]],
  '84-1': [
    [53, 46, 105, 111],
    [171, 47, 98, 112],
    [288, 48, 95, 111],
  ],
  '84-2': [
    [58, 67, 56, 81],
    [150, 68, 60, 77],
    [297, 66, 60, 74],
  ],
  '86-1': [[266, 39, 100, 45]],
  '86-2': [[269, 70, 106, 70]],
  '87-1': [
    [320, 32, 60, 78],
    [231, 33, 55, 79],
  ],
  '66-3': [[10, 55, 368, 142]],
  '67-2': [[4, 48, 377, 145]],
  '55-3': [[0, 0, 400, 196]],
  '76-2': [[20, 41, 310, 157]],
  '76-3': [[10, 42, 329, 156]],
}
for (const [id, boxes] of Object.entries(sheets)) await split(id, boxes, true)
// Aspersores de 2.5, 3, 5 y 7 L en una sola foto, sin los textos de la hoja del proveedor.
const cover = (boxes) =>
  Buffer.from(
    '<svg width="800" height="427" fill="white">' +
      boxes.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('') +
      '</svg>',
  )
const sprayers = await sharp(src('79-1'))
  .flatten({ background: 'white' })
  .composite([
    {
      input: cover([
        [146, 78, 26, 34],
        [145, 242, 19, 6],
        [218, 242, 17, 6],
        [228, 80, 150, 42],
        [288, 180, 10, 7],
        [292, 120, 90, 68],
        [470, 90, 24, 43],
        [523, 105, 14, 29],
        [553, 155, 21, 90],
      ]),
    },
  ])
  .png()
  .toBuffer()
const crop = (left, top, width, height) =>
  sharp(sprayers).extract({ left, top, width, height }).png().toBuffer()
await save(
  '79-1-1',
  sharp(
    await sharp({ create: { width: 290, height: 170, channels: 3, background: 'white' } })
      .composite([
        { input: await crop(488, 112, 68, 134), left: 4, top: 31 },
        { input: await crop(90, 82, 204, 164), left: 82, top: 1 },
      ])
      .png()
      .toBuffer(),
  ),
)
await save('79-1-3', sharp(src('79-1')).extract({ left: 636, top: 121, width: 160, height: 124 }))
