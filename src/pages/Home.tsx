import { Link } from 'react-router'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Mesajın yalnızca şifreyi bilene görünür</h1>
        <p className="lead">
          Mesajını yaz, bir şifre belirle, oluşan linki gönder. Mesaj hiçbir veritabanına
          kaydedilmez, linkin içinde taşınır.
        </p>
        <Link className="btn" to="/create-message">
          Mesaj gönder
        </Link>
        {/* Buton olması, buğunun klavye ve dokunmayla da açılmasını sağlar. */}
        <button type="button" className="fog">
          <span>Cuma 19.30’da eski iskelede buluşalım. Anahtar sende kalsın.</span>
        </button>
      </section>
      <ol className="steps">
        <li>
          <h2>Yaz ve şifrele</h2>
          <p>Mesajını yaz, yanına karşı tarafın bileceği bir şifre koy.</p>
        </li>
        <li>
          <h2>Linki gönder</h2>
          <p>Oluşan linki istediğin uygulamadan paylaş.</p>
        </li>
        <li>
          <h2>Şifreyle aç</h2>
          <p>Karşı taraf linki açar, şifreyi girer ve mesajı okur.</p>
        </li>
      </ol>
    </>
  )
}
