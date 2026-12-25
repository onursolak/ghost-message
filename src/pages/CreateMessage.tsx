import { useState, type SubmitEvent } from 'react'
import { encode } from '../lib/crypto.ts'

// Form kaybolunca klavye ve ekran okuyucu odağı yeni içeriğe taşınır.
const focusOnMount = (element: HTMLElement | null) => element?.focus()

export default function CreateMessage() {
  const [message, setMessage] = useState('')
  const [password, setPassword] = useState('')
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [link, setLink] = useState('')

  const ready = message.trim() !== '' && password !== ''

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    if (!ready || pending) return
    setPending(true)
    setFailed(false)
    try {
      const hash = await encode(message, password)
      setLink(`${window.location.origin}/view-message/${encodeURIComponent(hash)}`)
      setMessage('')
      setPassword('')
    } catch {
      setFailed(true)
    }
    setPending(false)
  }

  if (link) return <LinkResult link={link} />

  return (
    <div className="work">
      <h1>Mesajını yaz</h1>
      <form className="compose" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="message">Mesajın</label>
          <textarea
            id="message"
            placeholder="Mesajını buraya yaz"
            autoComplete="off"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password">Şifre</label>
          <input
            id="password"
            type="text"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-describedby="password-hint"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <p className="hint" id="password-hint">
            Şifreyi karşı tarafa linkten ayrı bir yoldan ilet.
          </p>
          <button className="btn" disabled={!ready || pending}>
            Mesajı oluştur
          </button>
          <p className="error" role="alert">
            {failed && 'Mesaj oluşturulamadı. Tekrar dene.'}
          </p>
        </div>
      </form>
    </div>
  )
}

function LinkResult({ link }: { link: string }) {
  const [copyLabel, setCopyLabel] = useState('Linki kopyala')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopyLabel('Link kopyalandı')
    } catch {
      setCopyLabel('Kopyalanamadı, linki elle seç')
    }
  }

  return (
    <div className="single">
      <h1 tabIndex={-1} ref={focusOnMount}>
        Linkin hazır
      </h1>
      <p className="linkbox">{link}</p>
      <p>Linki gönder, şifreyi ayrı bir yoldan ilet.</p>
      <button type="button" className="btn" aria-live="polite" onClick={handleCopy}>
        {copyLabel}
      </button>
    </div>
  )
}
