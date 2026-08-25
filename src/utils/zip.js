const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i += 1) {
    let c = i
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[i] = c >>> 0
  }
  return table
})()

function crc32(bytes) {
  let c = 0xffffffff
  for (let i = 0; i < bytes.length; i += 1) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function pushU16(out, value) {
  out.push(value & 0xff, (value >>> 8) & 0xff)
}

function pushU32(out, value) {
  out.push(value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff)
}

/**
 * Minimal ZIP writer using STORED (no compression) entries.
 * Enough to build a valid .docx, with no third-party dependency.
 */
export function createZip(files) {
  const encoder = new TextEncoder()
  const chunks = []
  const central = []
  let offset = 0

  files.forEach((file) => {
    const nameBytes = encoder.encode(file.name)
    const data = typeof file.content === 'string' ? encoder.encode(file.content) : file.content
    const crc = crc32(data)

    const local = []
    pushU32(local, 0x04034b50)
    pushU16(local, 20)
    pushU16(local, 0)
    pushU16(local, 0)
    pushU16(local, 0)
    pushU16(local, 0)
    pushU32(local, crc)
    pushU32(local, data.length)
    pushU32(local, data.length)
    pushU16(local, nameBytes.length)
    pushU16(local, 0)

    const localHeader = new Uint8Array(local)
    chunks.push(localHeader, nameBytes, data)

    const entry = []
    pushU32(entry, 0x02014b50)
    pushU16(entry, 20)
    pushU16(entry, 20)
    pushU16(entry, 0)
    pushU16(entry, 0)
    pushU16(entry, 0)
    pushU16(entry, 0)
    pushU32(entry, crc)
    pushU32(entry, data.length)
    pushU32(entry, data.length)
    pushU16(entry, nameBytes.length)
    pushU16(entry, 0)
    pushU16(entry, 0)
    pushU16(entry, 0)
    pushU16(entry, 0)
    pushU32(entry, 0)
    pushU32(entry, offset)
    central.push(new Uint8Array(entry), nameBytes)

    offset += localHeader.length + nameBytes.length + data.length
  })

  const centralSize = central.reduce((n, c) => n + c.length, 0)

  const end = []
  pushU32(end, 0x06054b50)
  pushU16(end, 0)
  pushU16(end, 0)
  pushU16(end, files.length)
  pushU16(end, files.length)
  pushU32(end, centralSize)
  pushU32(end, offset)
  pushU16(end, 0)

  const all = [...chunks, ...central, new Uint8Array(end)]
  const total = all.reduce((n, c) => n + c.length, 0)
  const out = new Uint8Array(total)
  let cursor = 0
  all.forEach((c) => {
    out.set(c, cursor)
    cursor += c.length
  })
  return out
}

export default createZip
