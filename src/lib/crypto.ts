/** Mesajı şifreler ve URL içinde güvenle taşınabilen bir metin döndürür. */
export async function encode(message: string, password: string): Promise<string> {
  // TODO: Proje sahibi yazacak.
  void [message, password]
  throw new Error('encode henüz yazılmadı')
}

/** Metni çözer ve mesajı döndürür. Şifre yanlışsa veya veri bozuksa hata fırlatır. */
export async function decode(hash: string, password: string): Promise<string> {
  // TODO: Proje sahibi yazacak.
  void [hash, password]
  throw new Error('decode henüz yazılmadı')
}
