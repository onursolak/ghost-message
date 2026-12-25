import { aesDecode, aesEncode } from './aes.ts'

export async function encode(message: string, password: string): Promise<string> {
  return aesEncode(message, password)
}

export async function decode(hash: string, password: string): Promise<string> {
  return aesDecode(hash, password)
}
