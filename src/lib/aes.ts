const SALT_LENGTH = 16
const PBKDF2_ITERATIONS = 600_000
const PLAIN = 0
const DEFLATED = 1

// Sabit IV yalnızca her mesajda yeni salt (yeni anahtar) üretildiği için güvenli.
const IV = new Uint8Array(12)

type Bytes = Uint8Array<ArrayBuffer>

export async function aesEncode(message: string, password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH))
  const key = await deriveKey(password, salt)
  const data = await pack(message)
  const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: IV }, key, data)
  return toBase64Url(concat(salt, new Uint8Array(encrypted)))
}

export async function aesDecode(hash: string, password: string): Promise<string> {
  const bytes = fromBase64Url(hash)
  const key = await deriveKey(password, bytes.slice(0, SALT_LENGTH))
  const data = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: IV },
    key,
    bytes.slice(SALT_LENGTH),
  )
  return unpack(new Uint8Array(data))
}

async function deriveKey(password: string, salt: Bytes): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password.normalize('NFC')),
    'PBKDF2',
    false,
    ['deriveKey'],
  )
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt,
      iterations: PBKDF2_ITERATIONS,
    },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

async function pack(message: string): Promise<Bytes> {
  const text = new TextEncoder().encode(message)
  const deflated = await transform(text, new CompressionStream('deflate-raw'))
  return deflated.length < text.length
    ? concat(Uint8Array.of(DEFLATED), deflated)
    : concat(Uint8Array.of(PLAIN), text)
}

async function unpack(data: Bytes): Promise<string> {
  const body = data.slice(1)
  const text =
    data[0] === DEFLATED ? await transform(body, new DecompressionStream('deflate-raw')) : body
  return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(text)
}

async function transform(
  data: Bytes,
  stream: CompressionStream | DecompressionStream,
): Promise<Bytes> {
  const output = new Blob([data]).stream().pipeThrough(stream)
  return new Uint8Array(await new Response(output).arrayBuffer())
}

function concat(first: Bytes, second: Bytes): Bytes {
  const result = new Uint8Array(first.length + second.length)
  result.set(first)
  result.set(second, first.length)
  return result
}

function toBase64Url(bytes: Bytes): string {
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('')
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}

function fromBase64Url(text: string): Bytes {
  const binary = atob(text.replaceAll('-', '+').replaceAll('_', '/'))
  return Uint8Array.from(binary, (char) => char.charCodeAt(0))
}
