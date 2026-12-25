import { useState, type SubmitEvent } from 'react'
import { Link, useParams } from 'react-router'
import { decode } from '../lib/crypto.ts'

// Form kaybolunca klavye ve ekran okuyucu odağı yeni içeriğe taşınır.
const focusOnMount = (element: HTMLElement | null) => element?.focus()

export default function ViewMessage() {
  const { hash = '' } = useParams()
  // Farklı bir linke geçilince önceki mesaj ve şifre state'te kalmasın.
  return <MessageGate key={hash} hash={hash} />
}

function MessageGate({ hash }: { hash: string }) {
  const [password, setPassword] = useState('')
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    if (!password || pending) return
    setPending(true)
    setFailed(false)
    try {
      setMessage(await decode(hash, password))
      setPassword('')
    } catch {
      setFailed(true)
    }
    setPending(false)
  }

  if (message !== null) return <OpenedMessage message={message} />

  return (
    <div className="single">
      <h1>Sana bir mesaj var</h1>
      <p className="preview" aria-hidden="true">
        Bu yazı örnek bir dolgudur ve mesajın kendisi değildir.
      </p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="password">Mesajı açmak için şifreyi gir</label>
        <input
          id="password"
          type="password"
          autoComplete="off"
          aria-describedby="password-error"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <p className="error" id="password-error" role="alert">
          {failed && 'Mesaj açılamadı. Şifreyi ve linki kontrol edip tekrar dene.'}
        </p>
        <button className="btn" disabled={!password || pending}>
          Mesajı aç
        </button>
      </form>
    </div>
  )
}

function OpenedMessage({ message }: { message: string }) {
  return (
    <div className="single">
      <h1 tabIndex={-1} ref={focusOnMount}>
        Mesajın
      </h1>
      <p className="message">{message}</p>
      <Link className="btn" to="/create-message">
        Sen de mesaj gönder
      </Link>
    </div>
  )
}
