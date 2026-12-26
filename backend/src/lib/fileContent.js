// Checks what a file really contains. The name and the MIME type come from the browser
// and can be faked, for example a web page renamed to "slip.png".
const startsWith = (buf, bytes) => buf.length >= bytes.length && bytes.every((b, i) => buf[i] === b)
const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
const JPG = [0xff, 0xd8, 0xff]
const OLD_OFFICE = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]

// Some scanners put a few blank characters before the %PDF- mark
const isPdf = (buf) => /^\ufeff?\s*%PDF-/.test(buf.subarray(0, 64).toString('utf8'))
const isZip = (buf) => startsWith(buf, [0x50, 0x4b, 0x03, 0x04]) || startsWith(buf, [0x50, 0x4b, 0x05, 0x06])
// Word, PowerPoint and Excel files are ZIP files with a known folder inside
const isOfficeZip = (folder) => (buf) =>
  startsWith(buf, [0x50, 0x4b, 0x03, 0x04]) && buf.includes('[Content_Types].xml') && buf.includes(folder)

function isText(buf) {
  if (startsWith(buf, [0xff, 0xfe]) || startsWith(buf, [0xfe, 0xff])) return true // UTF-16, saved by Notepad
  return !buf.includes(0)
}

const CHECKS = {
  '.jpg': (b) => startsWith(b, JPG),
  '.jpeg': (b) => startsWith(b, JPG),
  '.png': (b) => startsWith(b, PNG),
  '.pdf': isPdf,
  '.doc': (b) => startsWith(b, OLD_OFFICE),
  '.ppt': (b) => startsWith(b, OLD_OFFICE),
  '.xls': (b) => startsWith(b, OLD_OFFICE),
  '.docx': isOfficeZip('word/'),
  '.pptx': isOfficeZip('ppt/'),
  '.xlsx': isOfficeZip('xl/'),
  '.zip': isZip,
  '.txt': isText
}

export const contentMatches = (ext, buf) => Boolean(buf.length && CHECKS[ext] && CHECKS[ext](buf))

// The type of a deposit slip, read from its content; '' when it is not an image or a PDF
export function slipType(buf) {
  if (startsWith(buf, PNG)) return 'image/png'
  if (startsWith(buf, JPG)) return 'image/jpeg'
  if (isPdf(buf)) return 'application/pdf'
  return ''
}
